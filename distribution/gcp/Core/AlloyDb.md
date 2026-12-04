# AlloyDb


```text
gcp/Core/AlloyDb
```

```text
include('gcp/Core/AlloyDb')
```



| Illustration | AlloyDb | AlloyDbCard | AlloyDbGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/AlloyDb.png) | ![illustration for AlloyDb](../../gcp/Core/AlloyDb.Local.png) | ![illustration for AlloyDbCard](../../gcp/Core/AlloyDbCard.Local.png) | ![illustration for AlloyDbGroup](../../gcp/Core/AlloyDbGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$AlloyDbXs>`
- `<$AlloyDbSm>`
- `<$AlloyDbMd>`
- `<$AlloyDbLg>`





## AlloyDb

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AlloyDb
include('gcp/Core/AlloyDb')

' renders the element
AlloyDb('AlloyDb', 'Alloy Db', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element AlloyDb
include('gcp/Core/AlloyDb')

' renders the element
AlloyDb('AlloyDb', 'Alloy Db', 'an optional tech label', 'an optional description')
@enduml
```

## AlloyDbCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AlloyDbCard
include('gcp/Core/AlloyDb')

' renders the element
AlloyDbCard('AlloyDbCard', 'Alloy Db Card', 'an optional description')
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

' loads the Item which embeds the element AlloyDbCard
include('gcp/Core/AlloyDb')

' renders the element
AlloyDbCard('AlloyDbCard', 'Alloy Db Card', 'an optional description')
@enduml
```

## AlloyDbGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AlloyDbGroup
include('gcp/Core/AlloyDb')

' renders the element
AlloyDbGroup('AlloyDbGroup', 'Alloy Db Group', 'an optional tech label') {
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

' loads the Item which embeds the element AlloyDbGroup
include('gcp/Core/AlloyDb')

' renders the element
AlloyDbGroup('AlloyDbGroup', 'Alloy Db Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

