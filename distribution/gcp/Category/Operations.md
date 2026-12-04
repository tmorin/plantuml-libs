# Operations


```text
gcp/Category/Operations
```

```text
include('gcp/Category/Operations')
```



| Illustration | Operations | OperationsCard | OperationsGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Operations.png) | ![illustration for Operations](../../gcp/Category/Operations.Local.png) | ![illustration for OperationsCard](../../gcp/Category/OperationsCard.Local.png) | ![illustration for OperationsGroup](../../gcp/Category/OperationsGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$OperationsXs>`
- `<$OperationsSm>`
- `<$OperationsMd>`
- `<$OperationsLg>`





## Operations

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Operations
include('gcp/Category/Operations')

' renders the element
Operations('Operations', 'Operations', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Operations
include('gcp/Category/Operations')

' renders the element
Operations('Operations', 'Operations', 'an optional tech label', 'an optional description')
@enduml
```

## OperationsCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element OperationsCard
include('gcp/Category/Operations')

' renders the element
OperationsCard('OperationsCard', 'Operations Card', 'an optional description')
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

' loads the Item which embeds the element OperationsCard
include('gcp/Category/Operations')

' renders the element
OperationsCard('OperationsCard', 'Operations Card', 'an optional description')
@enduml
```

## OperationsGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element OperationsGroup
include('gcp/Category/Operations')

' renders the element
OperationsGroup('OperationsGroup', 'Operations Group', 'an optional tech label') {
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

' loads the Item which embeds the element OperationsGroup
include('gcp/Category/Operations')

' renders the element
OperationsGroup('OperationsGroup', 'Operations Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

