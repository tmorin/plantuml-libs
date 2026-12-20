# Haproxy


```text
simpleicons/H/Haproxy
```

```text
include('simpleicons/H/Haproxy')
```



| Illustration | Haproxy |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/H/Haproxy.png) | ![illustration for Haproxy](../../simpleicons/H/Haproxy.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$HaproxyXs>`
- `<$HaproxySm>`
- `<$HaproxyMd>`
- `<$HaproxyLg>`





## Haproxy

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Haproxy
include('simpleicons/H/Haproxy')

' renders the element
Haproxy('Haproxy', 'Haproxy', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Haproxy
include('simpleicons/H/Haproxy')

' renders the element
Haproxy('Haproxy', 'Haproxy', 'an optional tech label', 'an optional description')
@enduml
```

