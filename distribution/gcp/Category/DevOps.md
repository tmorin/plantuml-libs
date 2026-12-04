# DevOps


```text
gcp/Category/DevOps
```

```text
include('gcp/Category/DevOps')
```



| Illustration | DevOps | DevOpsCard | DevOpsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/DevOps.png) | ![illustration for DevOps](../../gcp/Category/DevOps.Local.png) | ![illustration for DevOpsCard](../../gcp/Category/DevOpsCard.Local.png) | ![illustration for DevOpsGroup](../../gcp/Category/DevOpsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$DevOpsXs>`
- `<$DevOpsSm>`
- `<$DevOpsMd>`
- `<$DevOpsLg>`





## DevOps

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DevOps
include('gcp/Category/DevOps')

' renders the element
DevOps('DevOps', 'Dev Ops', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element DevOps
include('gcp/Category/DevOps')

' renders the element
DevOps('DevOps', 'Dev Ops', 'an optional tech label', 'an optional description')
@enduml
```

## DevOpsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DevOpsCard
include('gcp/Category/DevOps')

' renders the element
DevOpsCard('DevOpsCard', 'Dev Ops Card', 'an optional description')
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

' loads the Item which embeds the element DevOpsCard
include('gcp/Category/DevOps')

' renders the element
DevOpsCard('DevOpsCard', 'Dev Ops Card', 'an optional description')
@enduml
```

## DevOpsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DevOpsGroup
include('gcp/Category/DevOps')

' renders the element
DevOpsGroup('DevOpsGroup', 'Dev Ops Group', 'an optional tech label') {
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

' loads the Item which embeds the element DevOpsGroup
include('gcp/Category/DevOps')

' renders the element
DevOpsGroup('DevOpsGroup', 'Dev Ops Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

