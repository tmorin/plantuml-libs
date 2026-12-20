# ServiceAppServiceBuilder


```text
azure/Item/NewIcons/ServiceAppServiceBuilder
```

```text
include('azure/Item/NewIcons/ServiceAppServiceBuilder')
```



| Illustration | ServiceAppServiceBuilder | ServiceAppServiceBuilderCard | ServiceAppServiceBuilderGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../../azure/Item/NewIcons/ServiceAppServiceBuilder.png) | ![illustration for ServiceAppServiceBuilder](../../../azure/Item/NewIcons/ServiceAppServiceBuilder.Local.png) | ![illustration for ServiceAppServiceBuilderCard](../../../azure/Item/NewIcons/ServiceAppServiceBuilderCard.Local.png) | ![illustration for ServiceAppServiceBuilderGroup](../../../azure/Item/NewIcons/ServiceAppServiceBuilderGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ServiceAppServiceBuilderXs>`
- `<$ServiceAppServiceBuilderSm>`
- `<$ServiceAppServiceBuilderMd>`
- `<$ServiceAppServiceBuilderLg>`





## ServiceAppServiceBuilder

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAppServiceBuilder
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilder('ServiceAppServiceBuilder', 'Service App Service Builder', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ServiceAppServiceBuilder
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilder('ServiceAppServiceBuilder', 'Service App Service Builder', 'an optional tech label', 'an optional description')
@enduml
```

## ServiceAppServiceBuilderCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAppServiceBuilderCard
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilderCard('ServiceAppServiceBuilderCard', 'Service App Service Builder Card', 'an optional description')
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

' loads the Item which embeds the element ServiceAppServiceBuilderCard
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilderCard('ServiceAppServiceBuilderCard', 'Service App Service Builder Card', 'an optional description')
@enduml
```

## ServiceAppServiceBuilderGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('azure/bootstrap')

' loads the Item which embeds the element ServiceAppServiceBuilderGroup
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilderGroup('ServiceAppServiceBuilderGroup', 'Service App Service Builder Group', 'an optional tech label') {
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

' loads the Item which embeds the element ServiceAppServiceBuilderGroup
include('azure/Item/NewIcons/ServiceAppServiceBuilder')

' renders the element
ServiceAppServiceBuilderGroup('ServiceAppServiceBuilderGroup', 'Service App Service Builder Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

