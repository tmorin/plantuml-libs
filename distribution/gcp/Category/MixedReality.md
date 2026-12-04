# MixedReality


```text
gcp/Category/MixedReality
```

```text
include('gcp/Category/MixedReality')
```



| Illustration | MixedReality | MixedRealityCard | MixedRealityGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/MixedReality.png) | ![illustration for MixedReality](../../gcp/Category/MixedReality.Local.png) | ![illustration for MixedRealityCard](../../gcp/Category/MixedRealityCard.Local.png) | ![illustration for MixedRealityGroup](../../gcp/Category/MixedRealityGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$MixedRealityXs>`
- `<$MixedRealitySm>`
- `<$MixedRealityMd>`
- `<$MixedRealityLg>`





## MixedReality

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MixedReality
include('gcp/Category/MixedReality')

' renders the element
MixedReality('MixedReality', 'Mixed Reality', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element MixedReality
include('gcp/Category/MixedReality')

' renders the element
MixedReality('MixedReality', 'Mixed Reality', 'an optional tech label', 'an optional description')
@enduml
```

## MixedRealityCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MixedRealityCard
include('gcp/Category/MixedReality')

' renders the element
MixedRealityCard('MixedRealityCard', 'Mixed Reality Card', 'an optional description')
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

' loads the Item which embeds the element MixedRealityCard
include('gcp/Category/MixedReality')

' renders the element
MixedRealityCard('MixedRealityCard', 'Mixed Reality Card', 'an optional description')
@enduml
```

## MixedRealityGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MixedRealityGroup
include('gcp/Category/MixedReality')

' renders the element
MixedRealityGroup('MixedRealityGroup', 'Mixed Reality Group', 'an optional tech label') {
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

' loads the Item which embeds the element MixedRealityGroup
include('gcp/Category/MixedReality')

' renders the element
MixedRealityGroup('MixedRealityGroup', 'Mixed Reality Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

