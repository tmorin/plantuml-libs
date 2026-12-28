# Simpleiconsstandard


```text
simpleicons/S/Simpleiconsstandard
```

```text
include('simpleicons/S/Simpleiconsstandard')
```



| Illustration | Simpleiconsstandard |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/S/Simpleiconsstandard.png) | ![illustration for Simpleiconsstandard](../../simpleicons/S/Simpleiconsstandard.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$SimpleiconsstandardXs>`
- `<$SimpleiconsstandardSm>`
- `<$SimpleiconsstandardMd>`
- `<$SimpleiconsstandardLg>`





## Simpleiconsstandard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Simpleiconsstandard
include('simpleicons/S/Simpleiconsstandard')

' renders the element
Simpleiconsstandard('Simpleiconsstandard', 'Simpleiconsstandard', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Simpleiconsstandard
include('simpleicons/S/Simpleiconsstandard')

' renders the element
Simpleiconsstandard('Simpleiconsstandard', 'Simpleiconsstandard', 'an optional tech label', 'an optional description')
@enduml
```

