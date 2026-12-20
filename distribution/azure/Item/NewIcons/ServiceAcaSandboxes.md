# ServiceAcaSandboxes


```text
azure/Item/NewIcons/ServiceAcaSandboxes
```

```text
include('azure/Item/NewIcons/ServiceAcaSandboxes')
```



| Illustration | ServiceAcaSandboxes | ServiceAcaSandboxesCard | ServiceAcaSandboxesGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../../azure/Item/NewIcons/ServiceAcaSandboxes.png) | ![illustration for ServiceAcaSandboxes](../../../azure/Item/NewIcons/ServiceAcaSandboxes.Local.png) | ![illustration for ServiceAcaSandboxesCard](../../../azure/Item/NewIcons/ServiceAcaSandboxesCard.Local.png) | ![illustration for ServiceAcaSandboxesGroup](../../../azure/Item/NewIcons/ServiceAcaSandboxesGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ServiceAcaSandboxesXs>`
- `<$ServiceAcaSandboxesSm>`
- `<$ServiceAcaSandboxesMd>`
- `<$ServiceAcaSandboxesLg>`





## ServiceAcaSandboxes

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxes
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxes('ServiceAcaSandboxes', 'Service Aca Sandboxes', 'an optional tech label', 'an optional description')
@enduml
```

### Load locally
```plantuml
@startuml
' configures the library
!global $INCLUSION_MODE="local"
!global $LIB_BASE_LOCATION="../../.."

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxes
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxes('ServiceAcaSandboxes', 'Service Aca Sandboxes', 'an optional tech label', 'an optional description')
@enduml
```

## ServiceAcaSandboxesCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxesCard
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxesCard('ServiceAcaSandboxesCard', 'Service Aca Sandboxes Card', 'an optional description')
@enduml
```

### Load locally
```plantuml
@startuml
' configures the library
!global $INCLUSION_MODE="local"
!global $LIB_BASE_LOCATION="../../.."

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxesCard
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxesCard('ServiceAcaSandboxesCard', 'Service Aca Sandboxes Card', 'an optional description')
@enduml
```

## ServiceAcaSandboxesGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxesGroup
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxesGroup('ServiceAcaSandboxesGroup', 'Service Aca Sandboxes Group', 'an optional tech label') {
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
!global $LIB_BASE_LOCATION="../../.."

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAcaSandboxesGroup
include('azure/Item/NewIcons/ServiceAcaSandboxes')

' renders the element
ServiceAcaSandboxesGroup('ServiceAcaSandboxesGroup', 'Service Aca Sandboxes Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

