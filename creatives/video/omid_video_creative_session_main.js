goog.module('omid.creatives.OmidVideoCreativeSessionMain');

const omidCreativeVideoSession = goog.require('omid.creatives.OmidVideoCreativeSession');

const omidSession = omidCreativeVideoSession.main([{
    'resourceUrl': '[INSERT RESOURCE URL]',
    'vendorKey': 'iabtechlab.com-omid',
    'verificationParameters': ''
}, {
    'resourceUrl': 'https://compliance.iabtechnologylab.com/compliance-js/omid-validation-verification-script-v1.js',
    'vendorKey': null,
    'verificationParameters': null
  }]);
omidSession.setCreativeType('video');
omidSession.setImpressionType('loaded');
omidSession.loaded();
document.getElementById("player").play();
