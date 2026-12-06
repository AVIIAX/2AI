module.exports = async function getToken(excludeIndexes = []) {
    // const list = [
    //   'AIzaSyCZRW7SbigSVRMdudvV4w3_taj-bNTxTng',
    //   'AIzaSyBvqdvK7sdvppLy6mWizz_1MLYRpKJrDeA',
    //   'AIzaSyBNXTWVW-JM9Z2pzV4jUiYBD6XsFByG0hM',
    //   'AIzaSyD_uugJTXbSzcXRGlYo2OTcvQh_oolPqtY',
    //   'AIzaSyByr0fabKHliiOjDD1NZ8AtBsKNCaip9Lc',
    //   'AIzaSyAg1ntqlZ-Z1FGQCWyyzGdt3TefijH5XXk',
    //   'AIzaSyCc4GxRVKMLRFuJ9SvbhaVORQVigZJxZR8',
    //   'AIzaSyAgT4Lr2JTVR3R4e7JHJhCeLXUlJ-ldc7o',
    //   'AIzaSyC-2qav0SfIOafqCPW8vUg691HS_tNpJEI'
    // ];

    // const list = [
    //   'AIzaSyCLhjiDASBwyfVkk-jV_xBr1Smfn5ifseA',
    //   ''
    // ];
    const list = [
        'AQ.Ab8RN6IY60t2ry77mkYtlGqOGPv72PXuHIjcIZyxjNmImMo0xg',
        'AQ.Ab8RN6JmXS_20nrFmNUH-gv_ibKdonS8GRBvWn5BZ3PSUWl7ew'
    ];

    // Create a filtered list excluding the specified indices
    const filteredList = list.filter((value, index) => !excludeIndexes.includes(index));

    // Pick a random value from the filtered list
    const randomIndex = Math.floor(Math.random() * filteredList.length);
    const value = filteredList[randomIndex];

    return {
        index: randomIndex,  // Note: This index is relative to the filtered list
        value: value
    };
};
