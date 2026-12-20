# Aisdk


```text
simpleicons/A/Aisdk
```

```text
include('simpleicons/A/Aisdk')
```



| Illustration | Aisdk |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/A/Aisdk.png) | ![illustration for Aisdk](../../simpleicons/A/Aisdk.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$AisdkXs>`
- `<$AisdkSm>`
- `<$AisdkMd>`
- `<$AisdkLg>`





## Aisdk

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Aisdk
include('simpleicons/A/Aisdk')

' renders the element
Aisdk('Aisdk', 'Aisdk', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Aisdk
include('simpleicons/A/Aisdk')

' renders the element
Aisdk('Aisdk', 'Aisdk', 'an optional tech label', 'an optional description')
@enduml
```

