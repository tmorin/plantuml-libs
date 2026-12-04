# VertexAi


```text
gcp/Core/VertexAi
```

```text
include('gcp/Core/VertexAi')
```



| Illustration | VertexAi | VertexAiCard | VertexAiGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/VertexAi.png) | ![illustration for VertexAi](../../gcp/Core/VertexAi.Local.png) | ![illustration for VertexAiCard](../../gcp/Core/VertexAiCard.Local.png) | ![illustration for VertexAiGroup](../../gcp/Core/VertexAiGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$VertexAiXs>`
- `<$VertexAiSm>`
- `<$VertexAiMd>`
- `<$VertexAiLg>`





## VertexAi

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element VertexAi
include('gcp/Core/VertexAi')

' renders the element
VertexAi('VertexAi', 'Vertex Ai', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element VertexAi
include('gcp/Core/VertexAi')

' renders the element
VertexAi('VertexAi', 'Vertex Ai', 'an optional tech label', 'an optional description')
@enduml
```

## VertexAiCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element VertexAiCard
include('gcp/Core/VertexAi')

' renders the element
VertexAiCard('VertexAiCard', 'Vertex Ai Card', 'an optional description')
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

' loads the Item which embeds the element VertexAiCard
include('gcp/Core/VertexAi')

' renders the element
VertexAiCard('VertexAiCard', 'Vertex Ai Card', 'an optional description')
@enduml
```

## VertexAiGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element VertexAiGroup
include('gcp/Core/VertexAi')

' renders the element
VertexAiGroup('VertexAiGroup', 'Vertex Ai Group', 'an optional tech label') {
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

' loads the Item which embeds the element VertexAiGroup
include('gcp/Core/VertexAi')

' renders the element
VertexAiGroup('VertexAiGroup', 'Vertex Ai Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

