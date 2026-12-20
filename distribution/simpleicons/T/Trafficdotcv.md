# Trafficdotcv


```text
simpleicons/T/Trafficdotcv
```

```text
include('simpleicons/T/Trafficdotcv')
```



| Illustration | Trafficdotcv |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/T/Trafficdotcv.png) | ![illustration for Trafficdotcv](../../simpleicons/T/Trafficdotcv.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$TrafficdotcvXs>`
- `<$TrafficdotcvSm>`
- `<$TrafficdotcvMd>`
- `<$TrafficdotcvLg>`





## Trafficdotcv

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Trafficdotcv
include('simpleicons/T/Trafficdotcv')

' renders the element
Trafficdotcv('Trafficdotcv', 'Trafficdotcv', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Trafficdotcv
include('simpleicons/T/Trafficdotcv')

' renders the element
Trafficdotcv('Trafficdotcv', 'Trafficdotcv', 'an optional tech label', 'an optional description')
@enduml
```

