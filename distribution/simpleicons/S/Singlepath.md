# Singlepath


```text
simpleicons/S/Singlepath
```

```text
include('simpleicons/S/Singlepath')
```



| Illustration | Singlepath |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/S/Singlepath.png) | ![illustration for Singlepath](../../simpleicons/S/Singlepath.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$SinglepathXs>`
- `<$SinglepathSm>`
- `<$SinglepathMd>`
- `<$SinglepathLg>`





## Singlepath

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Singlepath
include('simpleicons/S/Singlepath')

' renders the element
Singlepath('Singlepath', 'Singlepath', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Singlepath
include('simpleicons/S/Singlepath')

' renders the element
Singlepath('Singlepath', 'Singlepath', 'an optional tech label', 'an optional description')
@enduml
```

