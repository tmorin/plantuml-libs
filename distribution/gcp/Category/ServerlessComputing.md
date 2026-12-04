# ServerlessComputing


```text
gcp/Category/ServerlessComputing
```

```text
include('gcp/Category/ServerlessComputing')
```



| Illustration | ServerlessComputing | ServerlessComputingCard | ServerlessComputingGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/ServerlessComputing.png) | ![illustration for ServerlessComputing](../../gcp/Category/ServerlessComputing.Local.png) | ![illustration for ServerlessComputingCard](../../gcp/Category/ServerlessComputingCard.Local.png) | ![illustration for ServerlessComputingGroup](../../gcp/Category/ServerlessComputingGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$ServerlessComputingXs>`
- `<$ServerlessComputingSm>`
- `<$ServerlessComputingMd>`
- `<$ServerlessComputingLg>`





## ServerlessComputing

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ServerlessComputing
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputing('ServerlessComputing', 'Serverless Computing', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element ServerlessComputing
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputing('ServerlessComputing', 'Serverless Computing', 'an optional tech label', 'an optional description')
@enduml
```

## ServerlessComputingCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ServerlessComputingCard
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputingCard('ServerlessComputingCard', 'Serverless Computing Card', 'an optional description')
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

' loads the Item which embeds the element ServerlessComputingCard
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputingCard('ServerlessComputingCard', 'Serverless Computing Card', 'an optional description')
@enduml
```

## ServerlessComputingGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element ServerlessComputingGroup
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputingGroup('ServerlessComputingGroup', 'Serverless Computing Group', 'an optional tech label') {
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

' loads the Item which embeds the element ServerlessComputingGroup
include('gcp/Category/ServerlessComputing')

' renders the element
ServerlessComputingGroup('ServerlessComputingGroup', 'Serverless Computing Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

