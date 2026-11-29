# Non-volatile-macro
A light-weight macro to save and retrieve values on a Cisco video device. Particularly useful when values are needed to be preserved when the video device is rebooted.

Upon enabling for the first time, a new macro file is created "MemoryStore.js" where the values are stored. _**Note**: you will not see this dynamically added in the macro editor. However exiting the editor and going back in, you will then see it_.

The following is the contents of the file once it is created.
```javascript
const memory = {
  "Name": "John Doe",
  "Age": 50
}
```

### Update value
To update a specific value:
```javascript
await setValue('Name', 'Jane Doe')
```

### Read value
To read a specific value:
```javascript
let currentName = await readStorage('Name')
```
