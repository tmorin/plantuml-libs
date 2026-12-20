# Braveorigin


```text
simpleicons/B/Braveorigin
```

```text
include('simpleicons/B/Braveorigin')
```



| Illustration | Braveorigin |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/B/Braveorigin.png) | ![illustration for Braveorigin](../../simpleicons/B/Braveorigin.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$BraveoriginXs>`
- `<$BraveoriginSm>`
- `<$BraveoriginMd>`
- `<$BraveoriginLg>`





## Braveorigin

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Braveorigin
include('simpleicons/B/Braveorigin')

' renders the element
Braveorigin('Braveorigin', 'Braveorigin', 'an optional tech label', 'an optional description')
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
include('simpleicons/bootstrap')

' loads the Item which embeds the element Braveorigin
include('simpleicons/B/Braveorigin')

' renders the element
Braveorigin('Braveorigin', 'Braveorigin', 'an optional tech label', 'an optional description')
@enduml
```

