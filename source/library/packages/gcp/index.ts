import P from "path"
import { glob } from "glob"
import {
  PackageContext,
  PackageFactory,
} from "../../../generator/workdir/factories"
import { Item, Module, Package } from "../../../generator/workdir/manifest"
import { fetchArchive } from "../../../generator/workdir/archive"
import { getAbsoluteImagePath } from "../../../generator/workdir/paths"
import { toCamelCase, toSnakeCase } from "../../../generator/workdir/naming"
import {
  csvToCustomGroups,
  unifyItems,
} from "../../../generator/workdir/discovery"

// https://cloud.google.com/icons/
// The package mirrors two of Google's archives, the core products icons
// (gcp/Core) and the category icons (gcp/Category). Both are laid out as
// `<root>/<folder>/SVG/<file>.svg`, and the folder gives the item its name.
// GCP publishes no version string or dated URL to pin against, so this comment
// is the closest available freshness checkpoint.
// Last verified: 2026-12-04 — 19 core products icons, 26 category icons.
const CORE_ICONS_URL =
  "https://services.google.com/fh/files/misc/core-products-icons.zip"
const CATEGORY_ICONS_URL =
  "https://services.google.com/fh/files/misc/category-icons.zip"
const HOWTO = "doc/howto.upgrade-gcp-package.md"

export class GcpFactory implements PackageFactory {
  getUrn(): string {
    return "gcp"
  }

  private getItemUrn(
    moduleUrn: string,
    url: string,
    relativeImagePath: string,
  ) {
    const parts = relativeImagePath.split(P.sep)
    if (parts.length !== 4 || parts[2] !== "SVG") {
      throw new Error(
        `GCP icon discovery found (${relativeImagePath}) in (${url}), expected <root>/<folder>/SVG/<file>.svg — see ${HOWTO}`,
      )
    }
    const name = toCamelCase(parts[1]).replace(/^[0-9]/, (s) => `_${s}`)
    return `${moduleUrn}/${name}`
  }

  private async discover(
    context: PackageContext,
    moduleUrn: string,
    url: string,
    cwd: string,
  ): Promise<Array<Item>> {
    const discoveredSvg = (
      await glob("**/*.svg", {
        cwd,
        nodir: true,
      })
    ).sort()
    context.info("found (%s) icons for %s", discoveredSvg.length, moduleUrn)
    if (discoveredSvg.length === 0) {
      throw new Error(
        `GCP icon discovery returned 0 icons from (${url}) — upstream may have moved or changed structure again; see ${HOWTO}`,
      )
    }

    // two files must never share a URN, one of them would be lost
    const filesByUrn = new Map<string, string>()

    return discoveredSvg.map((relativeImagePathToGlob) => {
      const absoluteImagePath = getAbsoluteImagePath(
        context,
        cwd,
        relativeImagePathToGlob,
      )
      const imageSrcPath = P.relative(
        context.absoluteDstYamlDirPath,
        absoluteImagePath,
      )
      const itemUrn = this.getItemUrn(moduleUrn, url, relativeImagePathToGlob)
      const otherImagePath = filesByUrn.get(itemUrn)
      if (otherImagePath) {
        throw new Error(
          `GCP icon discovery derived (${itemUrn}) from both (${otherImagePath}) and (${relativeImagePathToGlob}) in (${url}) — see ${HOWTO}`,
        )
      }
      filesByUrn.set(itemUrn, relativeImagePathToGlob)
      return {
        urn: itemUrn,
        icon: {
          type: "Source",
          source: imageSrcPath,
        },
        elements: [
          {
            shape: {
              type: "Icon",
            },
          },
          {
            shape: {
              type: "IconCard",
            },
          },
          {
            shape: {
              type: "IconGroup",
            },
          },
        ],
      }
    })
  }

  private async createIconModule(
    context: PackageContext,
    name: "Core" | "Category",
    url: string,
  ): Promise<Module> {
    const cacheName = name.toLowerCase()
    const zipPath = P.join(context.pkgTmpDirPath, `${cacheName}.zip`)
    const zipDst = P.join(context.pkgTmpDirPath, cacheName)
    await fetchArchive(context, url, zipPath, zipDst)

    const urn = `${this.getUrn()}/${name}`
    return { urn, items: await this.discover(context, urn, url, zipDst) }
  }

  async create(context: PackageContext): Promise<Package> {
    const coreModule = await this.createIconModule(
      context,
      "Core",
      CORE_ICONS_URL,
    )
    const categoryModule = await this.createIconModule(
      context,
      "Category",
      CATEGORY_ICONS_URL,
    )

    const groupItems: Array<Item> = await csvToCustomGroups(
      this,
      P.join(__dirname, "groups.csv"),
    )
    context.info("found (%s) groups", groupItems.length)

    return {
      urn: this.getUrn(),
      templates: {
        bootstrap: `${this.getUrn()}/bootstrap.tera`,
      },
      modules: [
        coreModule,
        categoryModule,
        {
          urn: `${this.getUrn()}/Group`,
          items: unifyItems(groupItems),
        },
      ],
      examples: ["Diagram Elements Overview"].map((name) => ({
        name,
        template: `${this.getUrn()}/examples/${toSnakeCase(name)}.tera`,
      })),
    }
  }
}
