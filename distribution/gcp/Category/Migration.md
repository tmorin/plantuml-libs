# Migration


```text
gcp/Category/Migration
```

```text
include('gcp/Category/Migration')
```



| Illustration | Migration | MigrationCard | MigrationGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Migration.png) | ![illustration for Migration](../../gcp/Category/Migration.Local.png) | ![illustration for MigrationCard](../../gcp/Category/MigrationCard.Local.png) | ![illustration for MigrationGroup](../../gcp/Category/MigrationGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$MigrationXs>`
- `<$MigrationSm>`
- `<$MigrationMd>`
- `<$MigrationLg>`





## Migration

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Migration
include('gcp/Category/Migration')

' renders the element
Migration('Migration', 'Migration', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Migration
include('gcp/Category/Migration')

' renders the element
Migration('Migration', 'Migration', 'an optional tech label', 'an optional description')
@enduml
```

## MigrationCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MigrationCard
include('gcp/Category/Migration')

' renders the element
MigrationCard('MigrationCard', 'Migration Card', 'an optional description')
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

' loads the Item which embeds the element MigrationCard
include('gcp/Category/Migration')

' renders the element
MigrationCard('MigrationCard', 'Migration Card', 'an optional description')
@enduml
```

## MigrationGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MigrationGroup
include('gcp/Category/Migration')

' renders the element
MigrationGroup('MigrationGroup', 'Migration Group', 'an optional tech label') {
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

' loads the Item which embeds the element MigrationGroup
include('gcp/Category/Migration')

' renders the element
MigrationGroup('MigrationGroup', 'Migration Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

