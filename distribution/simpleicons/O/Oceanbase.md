# Oceanbase


```text
simpleicons/O/Oceanbase
```

```text
include('simpleicons/O/Oceanbase')
```



| Illustration | Oceanbase |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/O/Oceanbase.png) | ![illustration for Oceanbase](../../simpleicons/O/Oceanbase.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$OceanbaseXs>`
- `<$OceanbaseSm>`
- `<$OceanbaseMd>`
- `<$OceanbaseLg>`





## Oceanbase

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Oceanbase
include('simpleicons/O/Oceanbase')

' renders the element
Oceanbase('Oceanbase', 'Oceanbase', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Oceanbase
include('simpleicons/O/Oceanbase')

' renders the element
Oceanbase('Oceanbase', 'Oceanbase', 'an optional tech label', 'an optional description')
@enduml
```

