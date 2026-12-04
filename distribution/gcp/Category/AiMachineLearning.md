# AiMachineLearning


```text
gcp/Category/AiMachineLearning
```

```text
include('gcp/Category/AiMachineLearning')
```



| Illustration | AiMachineLearning | AiMachineLearningCard | AiMachineLearningGroup |
| :---: | :---: | :---: | :---: |
| ![illustration for Illustration](../../gcp/Category/AiMachineLearning.png) | ![illustration for AiMachineLearning](../../gcp/Category/AiMachineLearning.Local.png) | ![illustration for AiMachineLearningCard](../../gcp/Category/AiMachineLearningCard.Local.png) | ![illustration for AiMachineLearningGroup](../../gcp/Category/AiMachineLearningGroup.Local.png) |



## Sprites
The item provides the following sriptes:

- `<$AiMachineLearningXs>`
- `<$AiMachineLearningSm>`
- `<$AiMachineLearningMd>`
- `<$AiMachineLearningLg>`





## AiMachineLearning

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiMachineLearning
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearning('AiMachineLearning', 'Ai Machine Learning', 'an optional tech label', 'an optional description')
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

' loads the Item which embeds the element AiMachineLearning
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearning('AiMachineLearning', 'Ai Machine Learning', 'an optional tech label', 'an optional description')
@enduml
```

## AiMachineLearningCard

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiMachineLearningCard
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearningCard('AiMachineLearningCard', 'Ai Machine Learning Card', 'an optional description')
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

' loads the Item which embeds the element AiMachineLearningCard
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearningCard('AiMachineLearningCard', 'Ai Machine Learning Card', 'an optional description')
@enduml
```

## AiMachineLearningGroup

### Load remotely
```plantuml
@startuml
' configures the library
!global $LIB_BASE_LOCATION="https://raw.githubusercontent.com/tmorin/plantuml-libs/master/distribution"

' loads the library's bootstrap
!include $LIB_BASE_LOCATION/bootstrap.puml

' loads the package bootstrap
include('gcp/bootstrap')

' loads the Item which embeds the element AiMachineLearningGroup
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearningGroup('AiMachineLearningGroup', 'Ai Machine Learning Group', 'an optional tech label') {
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

' loads the Item which embeds the element AiMachineLearningGroup
include('gcp/Category/AiMachineLearning')

' renders the element
AiMachineLearningGroup('AiMachineLearningGroup', 'Ai Machine Learning Group', 'an optional tech label') {
    note as note
        the content of the group
    end note
}
@enduml
```

