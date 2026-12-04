# BigQuery


```text
gcp/Core/BigQuery
```

```text
include('gcp/Core/BigQuery')
```



| Illustration | BigQuery | BigQueryCard | BigQueryGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/BigQuery.png) | ![illustration for BigQuery](../../gcp/Core/BigQuery.Local.png) | ![illustration for BigQueryCard](../../gcp/Core/BigQueryCard.Local.png) | ![illustration for BigQueryGroup](../../gcp/Core/BigQueryGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$BigQueryXs>`
- `<$BigQuerySm>`
- `<$BigQueryMd>`
- `<$BigQueryLg>`





## BigQuery

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BigQuery
include('gcp/Core/BigQuery')

' renders the element
BigQuery('BigQuery', 'Big Query', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element BigQuery
include('gcp/Core/BigQuery')

' renders the element
BigQuery('BigQuery', 'Big Query', 'an optional tech label', 'an optional description')
@enduml
```

## BigQueryCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BigQueryCard
include('gcp/Core/BigQuery')

' renders the element
BigQueryCard('BigQueryCard', 'Big Query Card', 'an optional description')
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

' loads the Item which embeds the element BigQueryCard
include('gcp/Core/BigQuery')

' renders the element
BigQueryCard('BigQueryCard', 'Big Query Card', 'an optional description')
@enduml
```

## BigQueryGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BigQueryGroup
include('gcp/Core/BigQuery')

' renders the element
BigQueryGroup('BigQueryGroup', 'Big Query Group', 'an optional tech label') {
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

' loads the Item which embeds the element BigQueryGroup
include('gcp/Core/BigQuery')

' renders the element
BigQueryGroup('BigQueryGroup', 'Big Query Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

