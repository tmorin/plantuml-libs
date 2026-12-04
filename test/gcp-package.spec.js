const A = require("assert").strict
const F = require("fs")
const P = require("path")

require("ts-node/register")
// the factory comes first: its dependencies bring in the Node types, without
// which ts-node cannot compile factories.ts on its own
const { GcpFactory } = require("../source/library/packages/gcp")
const {
  DefaultPackageContext,
} = require("../source/generator/workdir/factories")

const TMP_DIR = P.resolve(".tmp/gcp-package-spec")
const PKG_TMP_DIR = P.join(TMP_DIR, "gcp")

const HOWTO = "doc/howto.upgrade-gcp-package.md"
const MODULES = [
  {
    urn: "gcp/Core",
    cacheName: "core",
    root: "Unique Icons",
    url: "https://services.google.com/fh/files/misc/core-products-icons.zip",
  },
  {
    urn: "gcp/Category",
    cacheName: "category",
    root: "Category Icons",
    url: "https://services.google.com/fh/files/misc/category-icons.zip",
  },
]
const [CORE, CATEGORY] = MODULES

const VALID_FILES = {
  core: ["Unique Icons/Compute Engine/SVG/ComputeEngine-512-color.svg"],
  category: ["Category Icons/Networking/SVG/Networking-512-color.svg"],
}

// a cached zip and its extracted directory are both reused, so nothing is
// downloaded: the zip only needs to carry the signature of an archive
function seed(files) {
  for (const { cacheName } of MODULES) {
    F.mkdirSync(P.join(PKG_TMP_DIR, cacheName), { recursive: true })
    F.writeFileSync(
      P.join(PKG_TMP_DIR, `${cacheName}.zip`),
      Buffer.from([0x50, 0x4b, 0x03, 0x04]),
    )
    for (const file of files[cacheName]) {
      const path = P.join(PKG_TMP_DIR, cacheName, file)
      F.mkdirSync(P.dirname(path), { recursive: true })
      F.writeFileSync(path, "<svg/>")
    }
  }
}

function create() {
  const context = new DefaultPackageContext(
    {
      tmpDirPath: TMP_DIR,
      tplDirPath: P.join(TMP_DIR, "templates"),
      dstYamlPath: P.join(TMP_DIR, "library.yaml"),
      absoluteDstYamlDirPath: TMP_DIR,
      cleanPkgTmpDir: false,
      packages: ["gcp"],
    },
    "gcp",
  )
  context.info = () => {}
  return new GcpFactory().create(context)
}

function urnsOf(pkg, moduleUrn) {
  return pkg.modules
    .find((module) => module.urn === moduleUrn)
    .items.map((item) => item.urn)
}

function rejectsNaming(...fragments) {
  return A.rejects(create(), (error) => {
    for (const fragment of [...fragments, HOWTO]) {
      A.ok(
        error.message.includes(fragment),
        `(${fragment}) is missing from: ${error.message}`,
      )
    }
    return true
  })
}

describe("gcp package", function () {
  beforeEach(async function () {
    F.rmSync(TMP_DIR, { recursive: true, force: true })
  })

  it("should return the Core, Category and Group modules, without Item", async function () {
    seed(VALID_FILES)
    const pkg = await create()
    A.deepEqual(
      pkg.modules.map((module) => module.urn),
      ["gcp/Core", "gcp/Category", "gcp/Group"],
    )
    A.deepEqual(urnsOf(pkg, "gcp/Core"), ["gcp/Core/ComputeEngine"])
    A.deepEqual(urnsOf(pkg, "gcp/Category"), ["gcp/Category/Networking"])
    A.deepEqual(pkg.modules[0].items[0].icon, {
      type: "Source",
      source: P.join("gcp", "core", VALID_FILES.core[0]),
    })
    A.deepEqual(
      pkg.modules[0].items[0].elements.map((element) => element.shape.type),
      ["Icon", "IconCard", "IconGroup"],
    )
  })

  it("should take the names from the folders", async function () {
    seed({
      core: ["Unique Icons/Security Operations/SVG/SecOps-512-color-rgb.svg"],
      category: [
        "Category Icons/Hybrid & Multicloud/SVG/Hybrid-512-color.svg",
        "Category Icons/AI _ Machine Learning/SVG/AI-512-color.svg",
      ],
    })
    const pkg = await create()
    A.deepEqual(urnsOf(pkg, "gcp/Core"), ["gcp/Core/SecurityOperations"])
    A.deepEqual(urnsOf(pkg, "gcp/Category"), [
      "gcp/Category/AiMachineLearning",
      "gcp/Category/HybridMulticloud",
    ])
  })

  it("should ignore the PNG, .ai and .DS_Store files", async function () {
    seed({
      core: [
        ...VALID_FILES.core,
        "Unique Icons/.DS_Store",
        "Unique Icons/Compute Engine/PNG/ComputeEngine-512-color.png",
        "Unique Icons/Compute Engine/ComputeEngine.ai",
        "Unique Icons/Cloud Run/PNG/CloudRun-512-color.png",
      ],
      category: [
        ...VALID_FILES.category,
        "Category Icons/Networking/.DS_Store",
        "Category Icons/Networking/PNG/Networking-512-color.png",
        "Category Icons/Networking/AI/Networking.ai",
      ],
    })
    const pkg = await create()
    A.deepEqual(urnsOf(pkg, "gcp/Core"), ["gcp/Core/ComputeEngine"])
    A.deepEqual(urnsOf(pkg, "gcp/Category"), ["gcp/Category/Networking"])
  })

  for (const { urn, cacheName, root, url } of MODULES) {
    it(`should reject when the archive of ${urn} has no SVG`, async function () {
      seed({
        ...VALID_FILES,
        [cacheName]: [`${root}/Compute Engine/PNG/icon.png`],
      })
      await rejectsNaming("0 icons", url)
    })
  }

  it("should reject two SVG files in one folder", async function () {
    const files = [
      "Unique Icons/Cloud SQL/SVG/CloudSQL-blue.svg",
      "Unique Icons/Cloud SQL/SVG/CloudSQL-red.svg",
    ]
    seed({ ...VALID_FILES, core: files })
    await rejectsNaming("gcp/Core/CloudSql", ...files, CORE.url)
  })

  it("should reject two folders collapsing to one name", async function () {
    const files = [
      "Category Icons/Hybrid & Multicloud/SVG/a.svg",
      "Category Icons/Hybrid Multicloud/SVG/b.svg",
    ]
    seed({ ...VALID_FILES, category: files })
    await rejectsNaming("gcp/Category/HybridMulticloud", ...files, CATEGORY.url)
  })

  for (const file of [
    "Unique Icons/stray.svg",
    "Unique Icons/Cloud Run/CloudRun.svg",
    "Unique Icons/Cloud Run/Other/CloudRun.svg",
    "Unique Icons/Cloud Run/SVG/dark/CloudRun.svg",
    "Archive/Unique Icons/Cloud Run/SVG/CloudRun.svg",
  ]) {
    it(`should reject the misplaced file (${file})`, async function () {
      seed({ ...VALID_FILES, core: [...VALID_FILES.core, file] })
      await rejectsNaming(file, CORE.url)
    })
  }
})
