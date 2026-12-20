# Zensical


```text
simpleicons/Z/Zensical
```

```text
include('simpleicons/Z/Zensical')
```



| Illustration | Zensical |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/Z/Zensical.png) | ![illustration for Zensical](../../simpleicons/Z/Zensical.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ZensicalXs>`
- `<$ZensicalSm>`
- `<$ZensicalMd>`
- `<$ZensicalLg>`





## Zensical

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Zensical
include('simpleicons/Z/Zensical')

' renders the element
Zensical('Zensical', 'Zensical', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Zensical
include('simpleicons/Z/Zensical')

' renders the element
Zensical('Zensical', 'Zensical', 'an optional tech label', 'an optional description')
@enduml
```

