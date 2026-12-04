# SecurityCommandCenter


```text
gcp/Core/SecurityCommandCenter
```

```text
include('gcp/Core/SecurityCommandCenter')
```



| Illustration | SecurityCommandCenter | SecurityCommandCenterCard | SecurityCommandCenterGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/SecurityCommandCenter.png) | ![illustration for SecurityCommandCenter](../../gcp/Core/SecurityCommandCenter.Local.png) | ![illustration for SecurityCommandCenterCard](../../gcp/Core/SecurityCommandCenterCard.Local.png) | ![illustration for SecurityCommandCenterGroup](../../gcp/Core/SecurityCommandCenterGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$SecurityCommandCenterXs>`
- `<$SecurityCommandCenterSm>`
- `<$SecurityCommandCenterMd>`
- `<$SecurityCommandCenterLg>`





## SecurityCommandCenter

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityCommandCenter
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenter('SecurityCommandCenter', 'Security Command Center', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element SecurityCommandCenter
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenter('SecurityCommandCenter', 'Security Command Center', 'an optional tech label', 'an optional description')
@enduml
```

## SecurityCommandCenterCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityCommandCenterCard
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenterCard('SecurityCommandCenterCard', 'Security Command Center Card', 'an optional description')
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

' loads the Item which embeds the element SecurityCommandCenterCard
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenterCard('SecurityCommandCenterCard', 'Security Command Center Card', 'an optional description')
@enduml
```

## SecurityCommandCenterGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityCommandCenterGroup
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenterGroup('SecurityCommandCenterGroup', 'Security Command Center Group', 'an optional tech label') {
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

' loads the Item which embeds the element SecurityCommandCenterGroup
include('gcp/Core/SecurityCommandCenter')

' renders the element
SecurityCommandCenterGroup('SecurityCommandCenterGroup', 'Security Command Center Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

