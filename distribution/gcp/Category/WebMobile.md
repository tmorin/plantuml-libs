# WebMobile


```text
gcp/Category/WebMobile
```

```text
include('gcp/Category/WebMobile')
```



| Illustration | WebMobile | WebMobileCard | WebMobileGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/WebMobile.png) | ![illustration for WebMobile](../../gcp/Category/WebMobile.Local.png) | ![illustration for WebMobileCard](../../gcp/Category/WebMobileCard.Local.png) | ![illustration for WebMobileGroup](../../gcp/Category/WebMobileGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$WebMobileXs>`
- `<$WebMobileSm>`
- `<$WebMobileMd>`
- `<$WebMobileLg>`





## WebMobile

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element WebMobile
include('gcp/Category/WebMobile')

' renders the element
WebMobile('WebMobile', 'Web Mobile', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element WebMobile
include('gcp/Category/WebMobile')

' renders the element
WebMobile('WebMobile', 'Web Mobile', 'an optional tech label', 'an optional description')
@enduml
```

## WebMobileCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element WebMobileCard
include('gcp/Category/WebMobile')

' renders the element
WebMobileCard('WebMobileCard', 'Web Mobile Card', 'an optional description')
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

' loads the Item which embeds the element WebMobileCard
include('gcp/Category/WebMobile')

' renders the element
WebMobileCard('WebMobileCard', 'Web Mobile Card', 'an optional description')
@enduml
```

## WebMobileGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element WebMobileGroup
include('gcp/Category/WebMobile')

' renders the element
WebMobileGroup('WebMobileGroup', 'Web Mobile Group', 'an optional tech label') {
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

' loads the Item which embeds the element WebMobileGroup
include('gcp/Category/WebMobile')

' renders the element
WebMobileGroup('WebMobileGroup', 'Web Mobile Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

