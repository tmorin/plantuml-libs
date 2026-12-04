# Collaboration


```text
gcp/Category/Collaboration
```

```text
include('gcp/Category/Collaboration')
```



| Illustration | Collaboration | CollaborationCard | CollaborationGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Collaboration.png) | ![illustration for Collaboration](../../gcp/Category/Collaboration.Local.png) | ![illustration for CollaborationCard](../../gcp/Category/CollaborationCard.Local.png) | ![illustration for CollaborationGroup](../../gcp/Category/CollaborationGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$CollaborationXs>`
- `<$CollaborationSm>`
- `<$CollaborationMd>`
- `<$CollaborationLg>`





## Collaboration

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Collaboration
include('gcp/Category/Collaboration')

' renders the element
Collaboration('Collaboration', 'Collaboration', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Collaboration
include('gcp/Category/Collaboration')

' renders the element
Collaboration('Collaboration', 'Collaboration', 'an optional tech label', 'an optional description')
@enduml
```

## CollaborationCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element CollaborationCard
include('gcp/Category/Collaboration')

' renders the element
CollaborationCard('CollaborationCard', 'Collaboration Card', 'an optional description')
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

' loads the Item which embeds the element CollaborationCard
include('gcp/Category/Collaboration')

' renders the element
CollaborationCard('CollaborationCard', 'Collaboration Card', 'an optional description')
@enduml
```

## CollaborationGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element CollaborationGroup
include('gcp/Category/Collaboration')

' renders the element
CollaborationGroup('CollaborationGroup', 'Collaboration Group', 'an optional tech label') {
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

' loads the Item which embeds the element CollaborationGroup
include('gcp/Category/Collaboration')

' renders the element
CollaborationGroup('CollaborationGroup', 'Collaboration Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

