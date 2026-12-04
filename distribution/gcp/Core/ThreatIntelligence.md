# ThreatIntelligence


```text
gcp/Core/ThreatIntelligence
```

```text
include('gcp/Core/ThreatIntelligence')
```



| Illustration | ThreatIntelligence | ThreatIntelligenceCard | ThreatIntelligenceGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/ThreatIntelligence.png) | ![illustration for ThreatIntelligence](../../gcp/Core/ThreatIntelligence.Local.png) | ![illustration for ThreatIntelligenceCard](../../gcp/Core/ThreatIntelligenceCard.Local.png) | ![illustration for ThreatIntelligenceGroup](../../gcp/Core/ThreatIntelligenceGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ThreatIntelligenceXs>`
- `<$ThreatIntelligenceSm>`
- `<$ThreatIntelligenceMd>`
- `<$ThreatIntelligenceLg>`





## ThreatIntelligence

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ThreatIntelligence
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligence('ThreatIntelligence', 'Threat Intelligence', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ThreatIntelligence
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligence('ThreatIntelligence', 'Threat Intelligence', 'an optional tech label', 'an optional description')
@enduml
```

## ThreatIntelligenceCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ThreatIntelligenceCard
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligenceCard('ThreatIntelligenceCard', 'Threat Intelligence Card', 'an optional description')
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

' loads the Item which embeds the element ThreatIntelligenceCard
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligenceCard('ThreatIntelligenceCard', 'Threat Intelligence Card', 'an optional description')
@enduml
```

## ThreatIntelligenceGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ThreatIntelligenceGroup
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligenceGroup('ThreatIntelligenceGroup', 'Threat Intelligence Group', 'an optional tech label') {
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

' loads the Item which embeds the element ThreatIntelligenceGroup
include('gcp/Core/ThreatIntelligence')

' renders the element
ThreatIntelligenceGroup('ThreatIntelligenceGroup', 'Threat Intelligence Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

