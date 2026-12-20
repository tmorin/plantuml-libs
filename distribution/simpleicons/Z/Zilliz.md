# Zilliz


```text
simpleicons/Z/Zilliz
```

```text
include('simpleicons/Z/Zilliz')
```



| Illustration | Zilliz |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/Z/Zilliz.png) | ![illustration for Zilliz](../../simpleicons/Z/Zilliz.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ZillizXs>`
- `<$ZillizSm>`
- `<$ZillizMd>`
- `<$ZillizLg>`





## Zilliz

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Zilliz
include('simpleicons/Z/Zilliz')

' renders the element
Zilliz('Zilliz', 'Zilliz', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Zilliz
include('simpleicons/Z/Zilliz')

' renders the element
Zilliz('Zilliz', 'Zilliz', 'an optional tech label', 'an optional description')
@enduml
```

