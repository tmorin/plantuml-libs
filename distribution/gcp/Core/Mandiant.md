# Mandiant


```text
gcp/Core/Mandiant
```

```text
include('gcp/Core/Mandiant')
```



| Illustration | Mandiant | MandiantCard | MandiantGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/Mandiant.png) | ![illustration for Mandiant](../../gcp/Core/Mandiant.Local.png) | ![illustration for MandiantCard](../../gcp/Core/MandiantCard.Local.png) | ![illustration for MandiantGroup](../../gcp/Core/MandiantGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$MandiantXs>`
- `<$MandiantSm>`
- `<$MandiantMd>`
- `<$MandiantLg>`





## Mandiant

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Mandiant
include('gcp/Core/Mandiant')

' renders the element
Mandiant('Mandiant', 'Mandiant', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Mandiant
include('gcp/Core/Mandiant')

' renders the element
Mandiant('Mandiant', 'Mandiant', 'an optional tech label', 'an optional description')
@enduml
```

## MandiantCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MandiantCard
include('gcp/Core/Mandiant')

' renders the element
MandiantCard('MandiantCard', 'Mandiant Card', 'an optional description')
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

' loads the Item which embeds the element MandiantCard
include('gcp/Core/Mandiant')

' renders the element
MandiantCard('MandiantCard', 'Mandiant Card', 'an optional description')
@enduml
```

## MandiantGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MandiantGroup
include('gcp/Core/Mandiant')

' renders the element
MandiantGroup('MandiantGroup', 'Mandiant Group', 'an optional tech label') {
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

' loads the Item which embeds the element MandiantGroup
include('gcp/Core/Mandiant')

' renders the element
MandiantGroup('MandiantGroup', 'Mandiant Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

