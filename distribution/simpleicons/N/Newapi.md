# Newapi


```text
simpleicons/N/Newapi
```

```text
include('simpleicons/N/Newapi')
```



| Illustration | Newapi |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/N/Newapi.png) | ![illustration for Newapi](../../simpleicons/N/Newapi.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$NewapiXs>`
- `<$NewapiSm>`
- `<$NewapiMd>`
- `<$NewapiLg>`





## Newapi

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Newapi
include('simpleicons/N/Newapi')

' renders the element
Newapi('Newapi', 'Newapi', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Newapi
include('simpleicons/N/Newapi')

' renders the element
Newapi('Newapi', 'Newapi', 'an optional tech label', 'an optional description')
@enduml
```

