# BusinessIntelligence


```text
gcp/Category/BusinessIntelligence
```

```text
include('gcp/Category/BusinessIntelligence')
```



| Illustration | BusinessIntelligence | BusinessIntelligenceCard | BusinessIntelligenceGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/BusinessIntelligence.png) | ![illustration for BusinessIntelligence](../../gcp/Category/BusinessIntelligence.Local.png) | ![illustration for BusinessIntelligenceCard](../../gcp/Category/BusinessIntelligenceCard.Local.png) | ![illustration for BusinessIntelligenceGroup](../../gcp/Category/BusinessIntelligenceGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$BusinessIntelligenceXs>`
- `<$BusinessIntelligenceSm>`
- `<$BusinessIntelligenceMd>`
- `<$BusinessIntelligenceLg>`





## BusinessIntelligence

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BusinessIntelligence
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligence('BusinessIntelligence', 'Business Intelligence', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element BusinessIntelligence
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligence('BusinessIntelligence', 'Business Intelligence', 'an optional tech label', 'an optional description')
@enduml
```

## BusinessIntelligenceCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BusinessIntelligenceCard
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligenceCard('BusinessIntelligenceCard', 'Business Intelligence Card', 'an optional description')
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

' loads the Item which embeds the element BusinessIntelligenceCard
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligenceCard('BusinessIntelligenceCard', 'Business Intelligence Card', 'an optional description')
@enduml
```

## BusinessIntelligenceGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element BusinessIntelligenceGroup
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligenceGroup('BusinessIntelligenceGroup', 'Business Intelligence Group', 'an optional tech label') {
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

' loads the Item which embeds the element BusinessIntelligenceGroup
include('gcp/Category/BusinessIntelligence')

' renders the element
BusinessIntelligenceGroup('BusinessIntelligenceGroup', 'Business Intelligence Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

