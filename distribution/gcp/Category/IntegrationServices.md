# IntegrationServices


```text
gcp/Category/IntegrationServices
```

```text
include('gcp/Category/IntegrationServices')
```



| Illustration | IntegrationServices | IntegrationServicesCard | IntegrationServicesGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/IntegrationServices.png) | ![illustration for IntegrationServices](../../gcp/Category/IntegrationServices.Local.png) | ![illustration for IntegrationServicesCard](../../gcp/Category/IntegrationServicesCard.Local.png) | ![illustration for IntegrationServicesGroup](../../gcp/Category/IntegrationServicesGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$IntegrationServicesXs>`
- `<$IntegrationServicesSm>`
- `<$IntegrationServicesMd>`
- `<$IntegrationServicesLg>`





## IntegrationServices

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element IntegrationServices
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServices('IntegrationServices', 'Integration Services', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element IntegrationServices
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServices('IntegrationServices', 'Integration Services', 'an optional tech label', 'an optional description')
@enduml
```

## IntegrationServicesCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element IntegrationServicesCard
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServicesCard('IntegrationServicesCard', 'Integration Services Card', 'an optional description')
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

' loads the Item which embeds the element IntegrationServicesCard
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServicesCard('IntegrationServicesCard', 'Integration Services Card', 'an optional description')
@enduml
```

## IntegrationServicesGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element IntegrationServicesGroup
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServicesGroup('IntegrationServicesGroup', 'Integration Services Group', 'an optional tech label') {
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

' loads the Item which embeds the element IntegrationServicesGroup
include('gcp/Category/IntegrationServices')

' renders the element
IntegrationServicesGroup('IntegrationServicesGroup', 'Integration Services Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

