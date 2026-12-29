const LED = 'led-wall-lamp';
const CLASSIC = 'classic-wall-lamp';

// Values that say "wall lamp" without saying which type
const UNSPECIFIED = ['', null, 'wall', 'wall-lamp', 'wall lamp'];

export const isWallLampType = (sub) => sub === LED || sub === CLASSIC;

// Mongo $or conditions selecting only the requested wall lamp type. The product's own
// subcategory wins, then its category, then its name. Keep in step with getWallLampType
// in client/src/utils/categoryMapping.js.
export const buildWallLampConditions = async (targetSub, Category) => {
  const typeCats = await Category.find({ slug: { $in: [LED, CLASSIC] } }).select('_id slug').lean();
  const targetIds = typeCats.filter((c) => c.slug === targetSub).map((c) => c._id);

  return [
    { subcategory: { $in: [targetSub, targetSub.replace(/-/g, ' ')] } },
    { subcategory: { $in: UNSPECIFIED }, category: { $in: targetIds } },
    {
      subcategory: { $in: UNSPECIFIED },
      category: { $nin: typeCats.map((c) => c._id) },
      name: targetSub === LED ? /\bled\b/i : { $not: /\bled\b/i },
    },
  ];
};
