# ServiceAzureDeviceRegistry


```text
azure/Item/NewIcons/ServiceAzureDeviceRegistry
```

```text
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')
```



| Illustration | ServiceAzureDeviceRegistry | ServiceAzureDeviceRegistryCard | ServiceAzureDeviceRegistryGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../../azure/Item/NewIcons/ServiceAzureDeviceRegistry.png) | ![illustration for ServiceAzureDeviceRegistry](../../../azure/Item/NewIcons/ServiceAzureDeviceRegistry.Local.png) | ![illustration for ServiceAzureDeviceRegistryCard](../../../azure/Item/NewIcons/ServiceAzureDeviceRegistryCard.Local.png) | ![illustration for ServiceAzureDeviceRegistryGroup](../../../azure/Item/NewIcons/ServiceAzureDeviceRegistryGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ServiceAzureDeviceRegistryXs>`
- `<$ServiceAzureDeviceRegistrySm>`
- `<$ServiceAzureDeviceRegistryMd>`
- `<$ServiceAzureDeviceRegistryLg>`





## ServiceAzureDeviceRegistry

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAzureDeviceRegistry
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistry('ServiceAzureDeviceRegistry', 'Service Azure Device Registry', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ServiceAzureDeviceRegistry
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistry('ServiceAzureDeviceRegistry', 'Service Azure Device Registry', 'an optional tech label', 'an optional description')
@enduml
```

## ServiceAzureDeviceRegistryCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAzureDeviceRegistryCard
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistryCard('ServiceAzureDeviceRegistryCard', 'Service Azure Device Registry Card', 'an optional description')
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

' loads the Item which embeds the element ServiceAzureDeviceRegistryCard
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistryCard('ServiceAzureDeviceRegistryCard', 'Service Azure Device Registry Card', 'an optional description')
@enduml
```

## ServiceAzureDeviceRegistryGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAzureDeviceRegistryGroup
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistryGroup('ServiceAzureDeviceRegistryGroup', 'Service Azure Device Registry Group', 'an optional tech label') {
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

' loads the Item which embeds the element ServiceAzureDeviceRegistryGroup
include('azure/Item/NewIcons/ServiceAzureDeviceRegistry')

' renders the element
ServiceAzureDeviceRegistryGroup('ServiceAzureDeviceRegistryGroup', 'Service Azure Device Registry Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

