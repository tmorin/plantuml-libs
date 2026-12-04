# Marketplace


```text
gcp/Category/Marketplace
```

```text
include('gcp/Category/Marketplace')
```



| Illustration | Marketplace | MarketplaceCard | MarketplaceGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/Marketplace.png) | ![illustration for Marketplace](../../gcp/Category/Marketplace.Local.png) | ![illustration for MarketplaceCard](../../gcp/Category/MarketplaceCard.Local.png) | ![illustration for MarketplaceGroup](../../gcp/Category/MarketplaceGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$MarketplaceXs>`
- `<$MarketplaceSm>`
- `<$MarketplaceMd>`
- `<$MarketplaceLg>`





## Marketplace

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element Marketplace
include('gcp/Category/Marketplace')

' renders the element
Marketplace('Marketplace', 'Marketplace', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element Marketplace
include('gcp/Category/Marketplace')

' renders the element
Marketplace('Marketplace', 'Marketplace', 'an optional tech label', 'an optional description')
@enduml
```

## MarketplaceCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MarketplaceCard
include('gcp/Category/Marketplace')

' renders the element
MarketplaceCard('MarketplaceCard', 'Marketplace Card', 'an optional description')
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

' loads the Item which embeds the element MarketplaceCard
include('gcp/Category/Marketplace')

' renders the element
MarketplaceCard('MarketplaceCard', 'Marketplace Card', 'an optional description')
@enduml
```

## MarketplaceGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element MarketplaceGroup
include('gcp/Category/Marketplace')

' renders the element
MarketplaceGroup('MarketplaceGroup', 'Marketplace Group', 'an optional tech label') {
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

' loads the Item which embeds the element MarketplaceGroup
include('gcp/Category/Marketplace')

' renders the element
MarketplaceGroup('MarketplaceGroup', 'Marketplace Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

