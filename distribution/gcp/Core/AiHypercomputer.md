# AiHypercomputer


```text
gcp/Core/AiHypercomputer
```

```text
include('gcp/Core/AiHypercomputer')
```



| Illustration | AiHypercomputer | AiHypercomputerCard | AiHypercomputerGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/AiHypercomputer.png) | ![illustration for AiHypercomputer](../../gcp/Core/AiHypercomputer.Local.png) | ![illustration for AiHypercomputerCard](../../gcp/Core/AiHypercomputerCard.Local.png) | ![illustration for AiHypercomputerGroup](../../gcp/Core/AiHypercomputerGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$AiHypercomputerXs>`
- `<$AiHypercomputerSm>`
- `<$AiHypercomputerMd>`
- `<$AiHypercomputerLg>`





## AiHypercomputer

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiHypercomputer
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputer('AiHypercomputer', 'Ai Hypercomputer', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element AiHypercomputer
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputer('AiHypercomputer', 'Ai Hypercomputer', 'an optional tech label', 'an optional description')
@enduml
```

## AiHypercomputerCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiHypercomputerCard
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputerCard('AiHypercomputerCard', 'Ai Hypercomputer Card', 'an optional description')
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

' loads the Item which embeds the element AiHypercomputerCard
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputerCard('AiHypercomputerCard', 'Ai Hypercomputer Card', 'an optional description')
@enduml
```

## AiHypercomputerGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiHypercomputerGroup
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputerGroup('AiHypercomputerGroup', 'Ai Hypercomputer Group', 'an optional tech label') {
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

' loads the Item which embeds the element AiHypercomputerGroup
include('gcp/Core/AiHypercomputer')

' renders the element
AiHypercomputerGroup('AiHypercomputerGroup', 'Ai Hypercomputer Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

