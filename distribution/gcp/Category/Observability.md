# Observability


```text
gcp/Category/Observability
```

```text
include('gcp/Category/Observability')
```



| Illustration | Observability | ObservabilityCard | ObservabilityGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Observability.png) | ![illustration for Observability](../../gcp/Category/Observability.Local.png) | ![illustration for ObservabilityCard](../../gcp/Category/ObservabilityCard.Local.png) | ![illustration for ObservabilityGroup](../../gcp/Category/ObservabilityGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ObservabilityXs>`
- `<$ObservabilitySm>`
- `<$ObservabilityMd>`
- `<$ObservabilityLg>`





## Observability

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Observability
include('gcp/Category/Observability')

' renders the element
Observability('Observability', 'Observability', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Observability
include('gcp/Category/Observability')

' renders the element
Observability('Observability', 'Observability', 'an optional tech label', 'an optional description')
@enduml
```

## ObservabilityCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ObservabilityCard
include('gcp/Category/Observability')

' renders the element
ObservabilityCard('ObservabilityCard', 'Observability Card', 'an optional description')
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

' loads the Item which embeds the element ObservabilityCard
include('gcp/Category/Observability')

' renders the element
ObservabilityCard('ObservabilityCard', 'Observability Card', 'an optional description')
@enduml
```

## ObservabilityGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ObservabilityGroup
include('gcp/Category/Observability')

' renders the element
ObservabilityGroup('ObservabilityGroup', 'Observability Group', 'an optional tech label') {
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

' loads the Item which embeds the element ObservabilityGroup
include('gcp/Category/Observability')

' renders the element
ObservabilityGroup('ObservabilityGroup', 'Observability Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

