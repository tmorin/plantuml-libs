# ServiceAiManager


```text
azure/Item/NewIcons/ServiceAiManager
```

```text
include('azure/Item/NewIcons/ServiceAiManager')
```



| Illustration | ServiceAiManager | ServiceAiManagerCard | ServiceAiManagerGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../../azure/Item/NewIcons/ServiceAiManager.png) | ![illustration for ServiceAiManager](../../../azure/Item/NewIcons/ServiceAiManager.Local.png) | ![illustration for ServiceAiManagerCard](../../../azure/Item/NewIcons/ServiceAiManagerCard.Local.png) | ![illustration for ServiceAiManagerGroup](../../../azure/Item/NewIcons/ServiceAiManagerGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ServiceAiManagerXs>`
- `<$ServiceAiManagerSm>`
- `<$ServiceAiManagerMd>`
- `<$ServiceAiManagerLg>`





## ServiceAiManager

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAiManager
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManager('ServiceAiManager', 'Service Ai Manager', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ServiceAiManager
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManager('ServiceAiManager', 'Service Ai Manager', 'an optional tech label', 'an optional description')
@enduml
```

## ServiceAiManagerCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAiManagerCard
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManagerCard('ServiceAiManagerCard', 'Service Ai Manager Card', 'an optional description')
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

' loads the Item which embeds the element ServiceAiManagerCard
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManagerCard('ServiceAiManagerCard', 'Service Ai Manager Card', 'an optional description')
@enduml
```

## ServiceAiManagerGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAiManagerGroup
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManagerGroup('ServiceAiManagerGroup', 'Service Ai Manager Group', 'an optional tech label') {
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

' loads the Item which embeds the element ServiceAiManagerGroup
include('azure/Item/NewIcons/ServiceAiManager')

' renders the element
ServiceAiManagerGroup('ServiceAiManagerGroup', 'Service Ai Manager Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

