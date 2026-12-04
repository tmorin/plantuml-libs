# Looker


```text
gcp/Core/Looker
```

```text
include('gcp/Core/Looker')
```



| Illustration | Looker | LookerCard | LookerGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/Looker.png) | ![illustration for Looker](../../gcp/Core/Looker.Local.png) | ![illustration for LookerCard](../../gcp/Core/LookerCard.Local.png) | ![illustration for LookerGroup](../../gcp/Core/LookerGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$LookerXs>`
- `<$LookerSm>`
- `<$LookerMd>`
- `<$LookerLg>`





## Looker

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Looker
include('gcp/Core/Looker')

' renders the element
Looker('Looker', 'Looker', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Looker
include('gcp/Core/Looker')

' renders the element
Looker('Looker', 'Looker', 'an optional tech label', 'an optional description')
@enduml
```

## LookerCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element LookerCard
include('gcp/Core/Looker')

' renders the element
LookerCard('LookerCard', 'Looker Card', 'an optional description')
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

' loads the Item which embeds the element LookerCard
include('gcp/Core/Looker')

' renders the element
LookerCard('LookerCard', 'Looker Card', 'an optional description')
@enduml
```

## LookerGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element LookerGroup
include('gcp/Core/Looker')

' renders the element
LookerGroup('LookerGroup', 'Looker Group', 'an optional tech label') {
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

' loads the Item which embeds the element LookerGroup
include('gcp/Core/Looker')

' renders the element
LookerGroup('LookerGroup', 'Looker Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

