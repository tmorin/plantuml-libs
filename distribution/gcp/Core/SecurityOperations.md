# SecurityOperations


```text
gcp/Core/SecurityOperations
```

```text
include('gcp/Core/SecurityOperations')
```



| Illustration | SecurityOperations | SecurityOperationsCard | SecurityOperationsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/SecurityOperations.png) | ![illustration for SecurityOperations](../../gcp/Core/SecurityOperations.Local.png) | ![illustration for SecurityOperationsCard](../../gcp/Core/SecurityOperationsCard.Local.png) | ![illustration for SecurityOperationsGroup](../../gcp/Core/SecurityOperationsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$SecurityOperationsXs>`
- `<$SecurityOperationsSm>`
- `<$SecurityOperationsMd>`
- `<$SecurityOperationsLg>`





## SecurityOperations

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityOperations
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperations('SecurityOperations', 'Security Operations', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element SecurityOperations
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperations('SecurityOperations', 'Security Operations', 'an optional tech label', 'an optional description')
@enduml
```

## SecurityOperationsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityOperationsCard
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperationsCard('SecurityOperationsCard', 'Security Operations Card', 'an optional description')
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

' loads the Item which embeds the element SecurityOperationsCard
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperationsCard('SecurityOperationsCard', 'Security Operations Card', 'an optional description')
@enduml
```

## SecurityOperationsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element SecurityOperationsGroup
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperationsGroup('SecurityOperationsGroup', 'Security Operations Group', 'an optional tech label') {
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

' loads the Item which embeds the element SecurityOperationsGroup
include('gcp/Core/SecurityOperations')

' renders the element
SecurityOperationsGroup('SecurityOperationsGroup', 'Security Operations Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

