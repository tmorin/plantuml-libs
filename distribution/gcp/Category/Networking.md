# Networking


```text
gcp/Category/Networking
```

```text
include('gcp/Category/Networking')
```



| Illustration | Networking | NetworkingCard | NetworkingGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Networking.png) | ![illustration for Networking](../../gcp/Category/Networking.Local.png) | ![illustration for NetworkingCard](../../gcp/Category/NetworkingCard.Local.png) | ![illustration for NetworkingGroup](../../gcp/Category/NetworkingGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$NetworkingXs>`
- `<$NetworkingSm>`
- `<$NetworkingMd>`
- `<$NetworkingLg>`





## Networking

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Networking
include('gcp/Category/Networking')

' renders the element
Networking('Networking', 'Networking', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Networking
include('gcp/Category/Networking')

' renders the element
Networking('Networking', 'Networking', 'an optional tech label', 'an optional description')
@enduml
```

## NetworkingCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element NetworkingCard
include('gcp/Category/Networking')

' renders the element
NetworkingCard('NetworkingCard', 'Networking Card', 'an optional description')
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

' loads the Item which embeds the element NetworkingCard
include('gcp/Category/Networking')

' renders the element
NetworkingCard('NetworkingCard', 'Networking Card', 'an optional description')
@enduml
```

## NetworkingGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element NetworkingGroup
include('gcp/Category/Networking')

' renders the element
NetworkingGroup('NetworkingGroup', 'Networking Group', 'an optional tech label') {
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

' loads the Item which embeds the element NetworkingGroup
include('gcp/Category/Networking')

' renders the element
NetworkingGroup('NetworkingGroup', 'Networking Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

