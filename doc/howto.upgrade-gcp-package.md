# How to upgrade the GCP package

This guide gives step-by-step instructions to upgrade the GCP package of the plantuml-libs repository. It follows the [Diátaxis How-to Guide](https://diataxis.fr/how-to-guides/) style and is designed for AI agents to execute.

## What the package mirrors

The package mirrors two of Google's archives, published on <https://cloud.google.com/icons/>:

| Module | Archive |
|---|---|
| `gcp/Core` | `https://services.google.com/fh/files/misc/core-products-icons.zip` |
| `gcp/Category` | `https://services.google.com/fh/files/misc/category-icons.zip` |

Both URLs are constants of `source/library/packages/gcp/index.ts`. They carry no version, so the only way to know whether the icons changed is to download them again.

`gcp/Group` does not come from these archives: it is built from `source/library/packages/gcp/groups.csv`.

### Expected layout and naming rule

- Every SVG file must be at `<root>/<folder>/SVG/<file>.svg`. The name of `<root>` is not checked.
- The item URN is `gcp/<Module>/<Name>`, where `<Name>` is `<folder>` in camel case, prefixed with `_` when it starts with a digit. The file name is not used.
- Only SVG files are read. Hidden entries and files with an upper-case `.SVG` extension are not matched.
- URNs are never hand-mapped: do not add a renaming table, an alias or a list of exceptions.

## Prerequisites

- The repository dependencies are installed (`npm ci`), with the Node.js version required by `engines` in `package.json`.
- The GitHub CLI `gh` is authenticated, to dispatch the build and open the pull request.

## Notes

Do not modify these directories by hand, they are generated: `./.workdir`, `./distribution` and `./public`.

## Steps

### 1. Create a feature branch

```bash
git checkout master
git pull
git checkout -b feat/upgrade-gcp-icons
```

### 2. Generate the work directory from fresh archives

```bash
SCRATCH="$(mktemp -d)"
npm run generate:workdir -- -p gcp -c -w "$SCRATCH"
```

`-c` forces a new download: without it, an archive already in the work directory is reused. `-w` keeps the shared `.workdir` untouched.

The log gives one icon count per module. If the command fails, see [Failure messages](#failure-messages).

If the download URLs no longer resolve, open <https://cloud.google.com/icons/> in a browser (the page needs JavaScript to show its links), find the core product icons and category icons downloads, and update the constants.

### 3. Compare the item counts with the SVG counts

The two numbers of each module must be equal:

```bash
unzip -Z1 "$SCRATCH/.tmp/gcp/core.zip" | grep -ci '\.svg$'
grep -c 'urn: gcp/Core/' "$SCRATCH/library.yaml"

unzip -Z1 "$SCRATCH/.tmp/gcp/category.zip" | grep -ci '\.svg$'
grep -c 'urn: gcp/Category/' "$SCRATCH/library.yaml"
```

A higher SVG count means that some entries are not matched (hidden entry or upper-case extension). List them with `unzip -Z1` and decide whether they are real icons.

### 4. Look for names shared by Core and Category

PlantUML names are global. An icon name present in both `gcp/Core` and `gcp/Category` gives two distinct URNs, so the generation does not detect it, but one definition overrides the other in `gcp/full` and `gcp/single`. This command must print nothing:

```bash
grep -oE 'urn: gcp/(Core|Category)/[A-Za-z0-9_]+' "$SCRATCH/library.yaml" | awk -F/ '{print $NF}' | sort | uniq -d
```

If it prints a name, report it to the maintainer before going further.

### 5. Review the changes

- List the URNs with `grep -E 'urn: gcp/(Core|Category)/' "$SCRATCH/library.yaml"` and compare them with the files of `distribution/gcp/Core` and `distribution/gcp/Category`. A removed or renamed folder removes a public URN without any failure.
- Check that every `include('gcp/...')` of `source/templates/gcp/examples/`, `bootstrap` aside, still matches an item URN, as well as the procedure calls using it. Nothing automated checks this.
- Update the "Last verified" date and counts in the header comment of `source/library/packages/gcp/index.ts`.
- If the factory or a template changed, run `npm run lint` and `npm test`.

### 6. Commit and push the branch

Add the files you changed, then commit. When a URN disappears, the change is breaking: mark it with `!`.

```bash
git add source/library/packages/gcp source/templates/gcp
git commit -m "feat(gcp): update the icons from Google Cloud"
git push -u origin feat/upgrade-gcp-icons
```

If Google changed the icons but no file of the repository changed, there is nothing to commit: push the branch as it is.

### 7. Dispatch the Package Builder

`distribution/` is regenerated only on GitHub, with this command:

```bash
gh workflow run package-builder.yaml --ref <branch> -f pkgName=gcp
```

Here `<branch>` is `feat/upgrade-gcp-icons`. The workflow generates the work directory, renders the package, then commits `distribution/` and pushes it to that branch. Dispatch once at a time per branch.

Follow the run with `gh run list --workflow package-builder.yaml` and `gh run watch <run-id>`.

### 8. Pull the generated changes

```bash
git pull origin feat/upgrade-gcp-icons
```

### 9. Check the outputs

```bash
ls distribution/gcp distribution/gcp/Core distribution/gcp/Category distribution/gcp/Group
```

Check that:

- `distribution/gcp/Core/` and `distribution/gcp/Category/` hold the icons listed in the work directory, and no icon that was removed upstream
- `distribution/gcp/Group/` holds the groups of `groups.csv`
- the rendered pictures show the icons: open several of them and `distribution/gcp/diagram_elements_overview.png`, and look for blank or black shapes
- `distribution/gcp/README.md` lists the modules and the example

### 10. Create a pull request

```bash
gh pr create \
  --title "feat(gcp): update the icons" \
  --body "Updated the GCP package with the latest Google Cloud icons." \
  --base master
```

If a URN disappeared, keep the `!` in the title and in the subject of a squash commit: the commit made by the Package Builder carries no breaking marker.

---

## Failure messages

The messages of the discovery name the archive URL. None of them is solved by renaming or mapping icons by hand: either Google changed the archive, or the discovery rules of `source/library/packages/gcp/index.ts` have to follow it.

| Message | Meaning | What to do |
|---|---|---|
| `GCP icon discovery returned 0 icons from (<url>)` | The archive holds no `.svg` file that is matched. | List the archive with `unzip -Z1`: it may have moved, or its format changed. |
| `GCP icon discovery found (<path>) in (<url>), expected <root>/<folder>/SVG/<file>.svg` | An SVG file is not at the expected depth, or its parent directory is not `SVG`. | Inspect the archive and adapt `getItemUrn()` to the new layout. |
| `GCP icon discovery derived (<urn>) from both (<path>) and (<path>) in (<url>)` | Two SVG files give the same URN: two files in one folder (such as a second colour variant), or two folder names equal once in camel case. | Decide with the maintainer which rule selects the files. |
| `unexpected response status (<status>) for (<url>)` | The download was refused, often because the URL moved. | Find the new link and update the constant. |
| `no response body`, `empty response body` or `response body is not a zip archive` | The URL does not serve the archive. | Retry, then check the link. |

A failure of the `gcp` discovery also stops a full `npm run generate:workdir`, which the npm publication runs on a tag: fix it before releasing.

## Troubleshooting the Package Builder

- **Render error**: check the `include` lines and procedure calls of `source/templates/gcp/bootstrap.tera` and `source/templates/gcp/examples/`.
- **"nothing to commit, working tree clean"**: the rendered files are identical to those of the branch, the package is already up to date.
- **Anything else**: read the logs of the run, and see [How to build a package](./howto.build-package.md).
