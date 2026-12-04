# Gke


```text
gcp/Core/Gke
```

```text
include('gcp/Core/Gke')
```



| Illustration | Gke | GkeCard | GkeGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/Gke.png) | ![illustration for Gke](../../gcp/Core/Gke.Local.png) | ![illustration for GkeCard](../../gcp/Core/GkeCard.Local.png) | ![illustration for GkeGroup](../../gcp/Core/GkeGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$GkeXs>`
- `<$GkeSm>`
- `<$GkeMd>`
- `<$GkeLg>`





## Gke

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Gke
include('gcp/Core/Gke')

' renders the element
Gke('Gke', 'Gke', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Gke
include('gcp/Core/Gke')

' renders the element
Gke('Gke', 'Gke', 'an optional tech label', 'an optional description')
@enduml
```

## GkeCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element GkeCard
include('gcp/Core/Gke')

' renders the element
GkeCard('GkeCard', 'Gke Card', 'an optional description')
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

' loads the Item which embeds the element GkeCard
include('gcp/Core/Gke')

' renders the element
GkeCard('GkeCard', 'Gke Card', 'an optional description')
@enduml
```

## GkeGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element GkeGroup
include('gcp/Core/Gke')

' renders the element
GkeGroup('GkeGroup', 'Gke Group', 'an optional tech label') {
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

' loads the Item which embeds the element GkeGroup
include('gcp/Core/Gke')

' renders the element
GkeGroup('GkeGroup', 'Gke Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

