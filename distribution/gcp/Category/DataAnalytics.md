# DataAnalytics


```text
gcp/Category/DataAnalytics
```

```text
include('gcp/Category/DataAnalytics')
```



| Illustration | DataAnalytics | DataAnalyticsCard | DataAnalyticsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/DataAnalytics.png) | ![illustration for DataAnalytics](../../gcp/Category/DataAnalytics.Local.png) | ![illustration for DataAnalyticsCard](../../gcp/Category/DataAnalyticsCard.Local.png) | ![illustration for DataAnalyticsGroup](../../gcp/Category/DataAnalyticsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$DataAnalyticsXs>`
- `<$DataAnalyticsSm>`
- `<$DataAnalyticsMd>`
- `<$DataAnalyticsLg>`





## DataAnalytics

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DataAnalytics
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalytics('DataAnalytics', 'Data Analytics', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element DataAnalytics
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalytics('DataAnalytics', 'Data Analytics', 'an optional tech label', 'an optional description')
@enduml
```

## DataAnalyticsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DataAnalyticsCard
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalyticsCard('DataAnalyticsCard', 'Data Analytics Card', 'an optional description')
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

' loads the Item which embeds the element DataAnalyticsCard
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalyticsCard('DataAnalyticsCard', 'Data Analytics Card', 'an optional description')
@enduml
```

## DataAnalyticsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DataAnalyticsGroup
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalyticsGroup('DataAnalyticsGroup', 'Data Analytics Group', 'an optional tech label') {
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

' loads the Item which embeds the element DataAnalyticsGroup
include('gcp/Category/DataAnalytics')

' renders the element
DataAnalyticsGroup('DataAnalyticsGroup', 'Data Analytics Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

