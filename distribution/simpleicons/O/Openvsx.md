# Openvsx


```text
simpleicons/O/Openvsx
```

```text
include('simpleicons/O/Openvsx')
```



| Illustration | Openvsx |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/O/Openvsx.png) | ![illustration for Openvsx](../../simpleicons/O/Openvsx.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$OpenvsxXs>`
- `<$OpenvsxSm>`
- `<$OpenvsxMd>`
- `<$OpenvsxLg>`





## Openvsx

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Openvsx
include('simpleicons/O/Openvsx')

' renders the element
Openvsx('Openvsx', 'Openvsx', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Openvsx
include('simpleicons/O/Openvsx')

' renders the element
Openvsx('Openvsx', 'Openvsx', 'an optional tech label', 'an optional description')
@enduml
```

