# ManagementTools


```text
gcp/Category/ManagementTools
```

```text
include('gcp/Category/ManagementTools')
```



| Illustration | ManagementTools | ManagementToolsCard | ManagementToolsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/ManagementTools.png) | ![illustration for ManagementTools](../../gcp/Category/ManagementTools.Local.png) | ![illustration for ManagementToolsCard](../../gcp/Category/ManagementToolsCard.Local.png) | ![illustration for ManagementToolsGroup](../../gcp/Category/ManagementToolsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ManagementToolsXs>`
- `<$ManagementToolsSm>`
- `<$ManagementToolsMd>`
- `<$ManagementToolsLg>`





## ManagementTools

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ManagementTools
include('gcp/Category/ManagementTools')

' renders the element
ManagementTools('ManagementTools', 'Management Tools', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ManagementTools
include('gcp/Category/ManagementTools')

' renders the element
ManagementTools('ManagementTools', 'Management Tools', 'an optional tech label', 'an optional description')
@enduml
```

## ManagementToolsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ManagementToolsCard
include('gcp/Category/ManagementTools')

' renders the element
ManagementToolsCard('ManagementToolsCard', 'Management Tools Card', 'an optional description')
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

' loads the Item which embeds the element ManagementToolsCard
include('gcp/Category/ManagementTools')

' renders the element
ManagementToolsCard('ManagementToolsCard', 'Management Tools Card', 'an optional description')
@enduml
```

## ManagementToolsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ManagementToolsGroup
include('gcp/Category/ManagementTools')

' renders the element
ManagementToolsGroup('ManagementToolsGroup', 'Management Tools Group', 'an optional tech label') {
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

' loads the Item which embeds the element ManagementToolsGroup
include('gcp/Category/ManagementTools')

' renders the element
ManagementToolsGroup('ManagementToolsGroup', 'Management Tools Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

