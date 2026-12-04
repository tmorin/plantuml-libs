# Apigee


```text
gcp/Core/Apigee
```

```text
include('gcp/Core/Apigee')
```



| Illustration | Apigee | ApigeeCard | ApigeeGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/Apigee.png) | ![illustration for Apigee](../../gcp/Core/Apigee.Local.png) | ![illustration for ApigeeCard](../../gcp/Core/ApigeeCard.Local.png) | ![illustration for ApigeeGroup](../../gcp/Core/ApigeeGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ApigeeXs>`
- `<$ApigeeSm>`
- `<$ApigeeMd>`
- `<$ApigeeLg>`





## Apigee

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Apigee
include('gcp/Core/Apigee')

' renders the element
Apigee('Apigee', 'Apigee', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Apigee
include('gcp/Core/Apigee')

' renders the element
Apigee('Apigee', 'Apigee', 'an optional tech label', 'an optional description')
@enduml
```

## ApigeeCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ApigeeCard
include('gcp/Core/Apigee')

' renders the element
ApigeeCard('ApigeeCard', 'Apigee Card', 'an optional description')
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

' loads the Item which embeds the element ApigeeCard
include('gcp/Core/Apigee')

' renders the element
ApigeeCard('ApigeeCard', 'Apigee Card', 'an optional description')
@enduml
```

## ApigeeGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ApigeeGroup
include('gcp/Core/Apigee')

' renders the element
ApigeeGroup('ApigeeGroup', 'Apigee Group', 'an optional tech label') {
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

' loads the Item which embeds the element ApigeeGroup
include('gcp/Core/Apigee')

' renders the element
ApigeeGroup('ApigeeGroup', 'Apigee Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

