# HybridMulticloud


```text
gcp/Category/HybridMulticloud
```

```text
include('gcp/Category/HybridMulticloud')
```



| Illustration | HybridMulticloud | HybridMulticloudCard | HybridMulticloudGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/HybridMulticloud.png) | ![illustration for HybridMulticloud](../../gcp/Category/HybridMulticloud.Local.png) | ![illustration for HybridMulticloudCard](../../gcp/Category/HybridMulticloudCard.Local.png) | ![illustration for HybridMulticloudGroup](../../gcp/Category/HybridMulticloudGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$HybridMulticloudXs>`
- `<$HybridMulticloudSm>`
- `<$HybridMulticloudMd>`
- `<$HybridMulticloudLg>`





## HybridMulticloud

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element HybridMulticloud
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloud('HybridMulticloud', 'Hybrid Multicloud', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element HybridMulticloud
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloud('HybridMulticloud', 'Hybrid Multicloud', 'an optional tech label', 'an optional description')
@enduml
```

## HybridMulticloudCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element HybridMulticloudCard
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloudCard('HybridMulticloudCard', 'Hybrid Multicloud Card', 'an optional description')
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

' loads the Item which embeds the element HybridMulticloudCard
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloudCard('HybridMulticloudCard', 'Hybrid Multicloud Card', 'an optional description')
@enduml
```

## HybridMulticloudGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element HybridMulticloudGroup
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloudGroup('HybridMulticloudGroup', 'Hybrid Multicloud Group', 'an optional tech label') {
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

' loads the Item which embeds the element HybridMulticloudGroup
include('gcp/Category/HybridMulticloud')

' renders the element
HybridMulticloudGroup('HybridMulticloudGroup', 'Hybrid Multicloud Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

