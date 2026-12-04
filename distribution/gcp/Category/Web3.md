# Web3


```text
gcp/Category/Web3
```

```text
include('gcp/Category/Web3')
```



| Illustration | Web3 | Web3Card | Web3Group |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Web3.png) | ![illustration for Web3](../../gcp/Category/Web3.Local.png) | ![illustration for Web3Card](../../gcp/Category/Web3Card.Local.png) | ![illustration for Web3Group](../../gcp/Category/Web3Group.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$Web3Xs>`
- `<$Web3Sm>`
- `<$Web3Md>`
- `<$Web3Lg>`





## Web3

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Web3
include('gcp/Category/Web3')

' renders the element
Web3('Web3', 'Web3', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Web3
include('gcp/Category/Web3')

' renders the element
Web3('Web3', 'Web3', 'an optional tech label', 'an optional description')
@enduml
```

## Web3Card

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Web3Card
include('gcp/Category/Web3')

' renders the element
Web3Card('Web3Card', 'Web3 Card', 'an optional description')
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

' loads the Item which embeds the element Web3Card
include('gcp/Category/Web3')

' renders the element
Web3Card('Web3Card', 'Web3 Card', 'an optional description')
@enduml
```

## Web3Group

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Web3Group
include('gcp/Category/Web3')

' renders the element
Web3Group('Web3Group', 'Web3 Group', 'an optional tech label') {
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

' loads the Item which embeds the element Web3Group
include('gcp/Category/Web3')

' renders the element
Web3Group('Web3Group', 'Web3 Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

