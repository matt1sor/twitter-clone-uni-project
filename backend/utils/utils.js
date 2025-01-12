const extractId = (object) => {
    return `#${object['@rid'].cluster}:${object['@rid'].position}`
}

module.exports = {
    extractId,
}
