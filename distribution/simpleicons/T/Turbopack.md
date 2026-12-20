# Turbopack


```text
simpleicons/T/Turbopack
```

```text
include('simpleicons/T/Turbopack')
```



| Illustration | Turbopack |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/T/Turbopack.png) | ![illustration for Turbopack](../../simpleicons/T/Turbopack.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$TurbopackXs>`
- `<$TurbopackSm>`
- `<$TurbopackMd>`
- `<$TurbopackLg>`





## Turbopack

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Turbopack
include('simpleicons/T/Turbopack')

' renders the element
Turbopack('Turbopack', 'Turbopack', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Turbopack
include('simpleicons/T/Turbopack')

' renders the element
Turbopack('Turbopack', 'Turbopack', 'an optional tech label', 'an optional description')
@enduml
```

