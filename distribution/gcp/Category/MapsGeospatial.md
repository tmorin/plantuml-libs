# MapsGeospatial


```text
gcp/Category/MapsGeospatial
```

```text
include('gcp/Category/MapsGeospatial')
```



| Illustration | MapsGeospatial | MapsGeospatialCard | MapsGeospatialGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/MapsGeospatial.png) | ![illustration for MapsGeospatial](../../gcp/Category/MapsGeospatial.Local.png) | ![illustration for MapsGeospatialCard](../../gcp/Category/MapsGeospatialCard.Local.png) | ![illustration for MapsGeospatialGroup](../../gcp/Category/MapsGeospatialGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$MapsGeospatialXs>`
- `<$MapsGeospatialSm>`
- `<$MapsGeospatialMd>`
- `<$MapsGeospatialLg>`





## MapsGeospatial

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MapsGeospatial
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatial('MapsGeospatial', 'Maps Geospatial', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element MapsGeospatial
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatial('MapsGeospatial', 'Maps Geospatial', 'an optional tech label', 'an optional description')
@enduml
```

## MapsGeospatialCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MapsGeospatialCard
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatialCard('MapsGeospatialCard', 'Maps Geospatial Card', 'an optional description')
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

' loads the Item which embeds the element MapsGeospatialCard
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatialCard('MapsGeospatialCard', 'Maps Geospatial Card', 'an optional description')
@enduml
```

## MapsGeospatialGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MapsGeospatialGroup
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatialGroup('MapsGeospatialGroup', 'Maps Geospatial Group', 'an optional tech label') {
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

' loads the Item which embeds the element MapsGeospatialGroup
include('gcp/Category/MapsGeospatial')

' renders the element
MapsGeospatialGroup('MapsGeospatialGroup', 'Maps Geospatial Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

