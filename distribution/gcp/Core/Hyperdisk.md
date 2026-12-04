# Hyperdisk


```text
gcp/Core/Hyperdisk
```

```text
include('gcp/Core/Hyperdisk')
```



| Illustration | Hyperdisk | HyperdiskCard | HyperdiskGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/Hyperdisk.png) | ![illustration for Hyperdisk](../../gcp/Core/Hyperdisk.Local.png) | ![illustration for HyperdiskCard](../../gcp/Core/HyperdiskCard.Local.png) | ![illustration for HyperdiskGroup](../../gcp/Core/HyperdiskGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$HyperdiskXs>`
- `<$HyperdiskSm>`
- `<$HyperdiskMd>`
- `<$HyperdiskLg>`





## Hyperdisk

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Hyperdisk
include('gcp/Core/Hyperdisk')

' renders the element
Hyperdisk('Hyperdisk', 'Hyperdisk', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Hyperdisk
include('gcp/Core/Hyperdisk')

' renders the element
Hyperdisk('Hyperdisk', 'Hyperdisk', 'an optional tech label', 'an optional description')
@enduml
```

## HyperdiskCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element HyperdiskCard
include('gcp/Core/Hyperdisk')

' renders the element
HyperdiskCard('HyperdiskCard', 'Hyperdisk Card', 'an optional description')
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

' loads the Item which embeds the element HyperdiskCard
include('gcp/Core/Hyperdisk')

' renders the element
HyperdiskCard('HyperdiskCard', 'Hyperdisk Card', 'an optional description')
@enduml
```

## HyperdiskGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element HyperdiskGroup
include('gcp/Core/Hyperdisk')

' renders the element
HyperdiskGroup('HyperdiskGroup', 'Hyperdisk Group', 'an optional tech label') {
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

' loads the Item which embeds the element HyperdiskGroup
include('gcp/Core/Hyperdisk')

' renders the element
HyperdiskGroup('HyperdiskGroup', 'Hyperdisk Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

