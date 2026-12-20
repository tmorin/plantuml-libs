# Browserslist


```text
simpleicons/B/Browserslist
```

```text
include('simpleicons/B/Browserslist')
```



| Illustration | Browserslist |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/B/Browserslist.png) | ![illustration for Browserslist](../../simpleicons/B/Browserslist.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$BrowserslistXs>`
- `<$BrowserslistSm>`
- `<$BrowserslistMd>`
- `<$BrowserslistLg>`





## Browserslist

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Browserslist
include('simpleicons/B/Browserslist')

' renders the element
Browserslist('Browserslist', 'Browserslist', 'an optional tech label', 'an optional description')
@enduml
```

### Load locally
```plantuml
@startuml
' configures the library
!global $INCLUSION_MODE="local"
!global $LIB_BASE_LOCATION="../.."

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Browserslist
include('simpleicons/B/Browserslist')

' renders the element
Browserslist('Browserslist', 'Browserslist', 'an optional tech label', 'an optional description')
@enduml
```

