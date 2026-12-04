# CloudRun


```text
gcp/Core/CloudRun
```

```text
include('gcp/Core/CloudRun')
```



| Illustration | CloudRun | CloudRunCard | CloudRunGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/CloudRun.png) | ![illustration for CloudRun](../../gcp/Core/CloudRun.Local.png) | ![illustration for CloudRunCard](../../gcp/Core/CloudRunCard.Local.png) | ![illustration for CloudRunGroup](../../gcp/Core/CloudRunGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$CloudRunXs>`
- `<$CloudRunSm>`
- `<$CloudRunMd>`
- `<$CloudRunLg>`





## CloudRun

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRun
include('gcp/Core/CloudRun')

' renders the element
CloudRun('CloudRun', 'Cloud Run', 'an optional tech label', 'an optional description')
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
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRun
include('gcp/Core/CloudRun')

' renders the element
CloudRun('CloudRun', 'Cloud Run', 'an optional tech label', 'an optional description')
@enduml
```

## CloudRunCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRunCard
include('gcp/Core/CloudRun')

' renders the element
CloudRunCard('CloudRunCard', 'Cloud Run Card', 'an optional description')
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
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRunCard
include('gcp/Core/CloudRun')

' renders the element
CloudRunCard('CloudRunCard', 'Cloud Run Card', 'an optional description')
@enduml
```

## CloudRunGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRunGroup
include('gcp/Core/CloudRun')

' renders the element
CloudRunGroup('CloudRunGroup', 'Cloud Run Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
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
include('gcp/bootstrap')

' loads the Item which embeds the element CloudRunGroup
include('gcp/Core/CloudRun')

' renders the element
CloudRunGroup('CloudRunGroup', 'Cloud Run Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

