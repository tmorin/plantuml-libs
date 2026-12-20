# Kitty


```text
simpleicons/K/Kitty
```

```text
include('simpleicons/K/Kitty')
```



| Illustration | Kitty |
| :---: | :---: |
| ![illustration for Illustration](../../simpleicons/K/Kitty.png) | ![illustration for Kitty](../../simpleicons/K/Kitty.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$KittyXs>`
- `<$KittySm>`
- `<$KittyMd>`
- `<$KittyLg>`





## Kitty

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('simpleicons/bootstrap')

' loads the Item which embeds the element Kitty
include('simpleicons/K/Kitty')

' renders the element
Kitty('Kitty', 'Kitty', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Kitty
include('simpleicons/K/Kitty')

' renders the element
Kitty('Kitty', 'Kitty', 'an optional tech label', 'an optional description')
@enduml
```

