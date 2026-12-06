过滤器按以下方式应用：

1. 无过滤器
    - 包含所有实体
2. 仅包含
    - 实体列在 entities include 中：包含
    - 否则，实体匹配 domain include：包含
    - 否则，实体匹配 glob include：包含
    - 否则：排除
3. 仅排除
    - 实体列在 exclude 中：排除
    - 否则，实体匹配 domain exclude：排除
    - 否则，实体匹配 glob exclude：排除
    - 否则：包含
4. domain 和/或 glob 包含（可能也有排除）
    - 实体列在 entities include 中：包含
    - 否则，实体列在 entities exclude 中：排除
    - 否则，实体匹配 glob include：包含
    - 否则，实体匹配 glob exclude：排除
    - 否则，实体匹配 domain include：包含
    - 否则：排除
5. domain 和/或 glob 排除（无 domain 和/或 glob 包含）
    - 实体列在 entities include 中：包含
    - 否则，实体列在 exclude 中：排除
    - 否则，实体匹配 glob exclude：排除
    - 否则，实体匹配 domain exclude：排除
    - 否则：包含
6. 无 domain 和/或 glob 包含或排除
    - 实体列在 entities include 中：包含
    - 否则：排除

实体 glob 中可以使用以下字符：

`*` - 星号代表零个、一个或多个字符
`?` - 问号代表零个或一个字符
