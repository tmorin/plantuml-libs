# Agents


```text
gcp/Category/Agents
```

```text
include('gcp/Category/Agents')
```



| Illustration | Agents | AgentsCard | AgentsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Agents.png) | ![illustration for Agents](../../gcp/Category/Agents.Local.png) | ![illustration for AgentsCard](../../gcp/Category/AgentsCard.Local.png) | ![illustration for AgentsGroup](../../gcp/Category/AgentsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$AgentsXs>`
- `<$AgentsSm>`
- `<$AgentsMd>`
- `<$AgentsLg>`





## Agents

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Agents
include('gcp/Category/Agents')

' renders the element
Agents('Agents', 'Agents', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Agents
include('gcp/Category/Agents')

' renders the element
Agents('Agents', 'Agents', 'an optional tech label', 'an optional description')
@enduml
```

## AgentsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AgentsCard
include('gcp/Category/Agents')

' renders the element
AgentsCard('AgentsCard', 'Agents Card', 'an optional description')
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

' loads the Item which embeds the element AgentsCard
include('gcp/Category/Agents')

' renders the element
AgentsCard('AgentsCard', 'Agents Card', 'an optional description')
@enduml
```

## AgentsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AgentsGroup
include('gcp/Category/Agents')

' renders the element
AgentsGroup('AgentsGroup', 'Agents Group', 'an optional tech label') {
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

' loads the Item which embeds the element AgentsGroup
include('gcp/Category/Agents')

' renders the element
AgentsGroup('AgentsGroup', 'Agents Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

