# DistributedCloud


```text
gcp/Core/DistributedCloud
```

```text
include('gcp/Core/DistributedCloud')
```



| Illustration | DistributedCloud | DistributedCloudCard | DistributedCloudGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Core/DistributedCloud.png) | ![illustration for DistributedCloud](../../gcp/Core/DistributedCloud.Local.png) | ![illustration for DistributedCloudCard](../../gcp/Core/DistributedCloudCard.Local.png) | ![illustration for DistributedCloudGroup](../../gcp/Core/DistributedCloudGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$DistributedCloudXs>`
- `<$DistributedCloudSm>`
- `<$DistributedCloudMd>`
- `<$DistributedCloudLg>`





## DistributedCloud

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DistributedCloud
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloud('DistributedCloud', 'Distributed Cloud', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element DistributedCloud
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloud('DistributedCloud', 'Distributed Cloud', 'an optional tech label', 'an optional description')
@enduml
```

## DistributedCloudCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DistributedCloudCard
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloudCard('DistributedCloudCard', 'Distributed Cloud Card', 'an optional description')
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

' loads the Item which embeds the element DistributedCloudCard
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloudCard('DistributedCloudCard', 'Distributed Cloud Card', 'an optional description')
@enduml
```

## DistributedCloudGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element DistributedCloudGroup
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloudGroup('DistributedCloudGroup', 'Distributed Cloud Group', 'an optional tech label') {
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

' loads the Item which embeds the element DistributedCloudGroup
include('gcp/Core/DistributedCloud')

' renders the element
DistributedCloudGroup('DistributedCloudGroup', 'Distributed Cloud Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

