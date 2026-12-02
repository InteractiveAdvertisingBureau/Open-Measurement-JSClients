goog.module('omid.creatives.OmidCreativeSessionMain');

const OmidCreativeSession = goog.require('omid.creatives.OmidCreativeSession');

const omidSession = OmidCreativeSession.main([{
  'resourceUrl': '[INSERT RESOURCE URL]',
    'vendorKey': 'ignored',
    'verificationParameters': 'ignored'
}, {
  'resourceUrl': 'https://compliance.iabtechnologylab.com/compliance-js/omid-validation-verification-script-v1.js',
  'vendorKey': null,
  'verificationParameters': null
}]);
omidSession.setCreativeType('htmlDisplay');
omidSession.setImpressionType('loaded');
omidSession.loaded();
omidSession.impressionOccurred();
