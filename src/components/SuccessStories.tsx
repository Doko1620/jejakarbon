import { useState } from 'react';
import { useTranslation } from '../contexts/LanguageContext';
import {
    Star, MapPin, Calendar, Leaf, TrendingDown, Award, X,
    ChevronRight, Users, Quote
} from 'lucide-react';
import { successStories, SuccessStory } from '../data/successStoriesData';

function StoryModal({ story, onClose }: { story: SuccessStory; onClose: () => void }) {
    const { language, t } = useTranslation();
    const isBM = language === 'ms';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex items-center justify-between">
                    <h3 className="text-xl font-serif font-bold text-gray-900">
                        {isBM ? story.farmer.nameBM : story.farmer.name}
                    </h3>
                    <button
                        onClick={onClose}
                        className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
                    >
                        <X className="w-5 h-5 text-gray-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Profile */}
                    <div className="flex items-center gap-4">
                        <img
                            src={story.photoUrl}
                            alt={story.farmer.name}
                            className="w-20 h-20 rounded-2xl object-cover"
                        />
                        <div>
                            <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                                <MapPin className="w-4 h-4" />
                                {story.farmer.location}
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 text-sm mb-1">
                                <Leaf className="w-4 h-4" />
                                {isBM ? story.farmer.cropTypeBM : story.farmer.cropType} • {story.farmer.farmSize} hectares
                            </div>
                            <div className="flex items-center gap-2 text-gray-600 text-sm">
                                <Calendar className="w-4 h-4" />
                                {story.farmer.yearsExperience} years experience
                            </div>
                        </div>
                    </div>

                    {/* Results Grid */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-emerald-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-emerald-600">-{story.results.costReduction.percentage}%</div>
                            <div className="text-xs text-gray-600">{t('stories.costReduction')}</div>
                            <div className="text-sm font-medium text-emerald-700">RM {story.results.costReduction.amount.toLocaleString()}</div>
                        </div>
                        <div className="bg-emerald-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-emerald-600">-{story.results.emissionsReduction.percentage}%</div>
                            <div className="text-xs text-gray-600">{t('stories.emissionsReduced')}</div>
                            <div className="text-sm font-medium text-emerald-700">{story.results.emissionsReduction.tonnes}t CO₂</div>
                        </div>
                        <div className="bg-emerald-50 rounded-xl p-4 text-center">
                            <div className="text-2xl font-bold text-emerald-600">{story.results.creditsEarned.count}</div>
                            <div className="text-xs text-gray-600">{t('stories.creditsEarned')}</div>
                            <div className="text-sm font-medium text-emerald-700">RM {story.results.creditsEarned.value}</div>
                        </div>
                    </div>

                    {/* Quote */}
                    <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6">
                        <Quote className="w-8 h-8 text-emerald-300 mb-3" />
                        <p className="text-lg text-gray-700 italic leading-relaxed">
                            "{isBM ? story.testimonial.quoteBM : story.testimonial.quoteEN}"
                        </p>
                    </div>

                    {/* Case Study */}
                    <div className="space-y-4">
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Background</h4>
                            <p className="text-gray-600 text-sm">
                                {isBM ? story.caseStudy.backgroundBM : story.caseStudy.backgroundEN}
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Challenge</h4>
                            <p className="text-gray-600 text-sm">
                                {isBM ? story.caseStudy.challengeBM : story.caseStudy.challengeEN}
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Solution</h4>
                            <p className="text-gray-600 text-sm">
                                {isBM ? story.caseStudy.solutionBM : story.caseStudy.solutionEN}
                            </p>
                        </div>
                    </div>

                    {/* Additional Benefits */}
                    <div className="flex flex-wrap gap-2">
                        {(isBM ? story.results.additionalBenefitsBM : story.results.additionalBenefits).map((benefit, i) => (
                            <span key={i} className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                                {benefit}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SuccessStories() {
    const { language, t } = useTranslation();
    const [selectedStory, setSelectedStory] = useState<SuccessStory | null>(null);
    const isBM = language === 'ms';

    return (
        <section id="stories" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 mb-4">
                        <Users className="w-4 h-4 text-emerald-700" />
                        <span className="text-sm font-medium text-emerald-800">{t('stories.badge')}</span>
                    </div>
                    <h2 className="section-title">{t('stories.title')}</h2>
                    <p className="section-subtitle max-w-2xl mx-auto">{t('stories.subtitle')}</p>
                </div>

                {/* Stories Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {successStories.map((story) => (
                        <div
                            key={story.id}
                            className="card group cursor-pointer hover:border-emerald-200"
                            onClick={() => setSelectedStory(story)}
                        >
                            {/* Photo & Profile */}
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    src={story.photoUrl}
                                    alt={story.farmer.name}
                                    className="w-16 h-16 rounded-2xl object-cover group-hover:scale-105 transition-transform"
                                />
                                <div>
                                    <h3 className="font-semibold text-gray-800 group-hover:text-emerald-700 transition-colors">
                                        {isBM ? story.farmer.nameBM : story.farmer.name}
                                    </h3>
                                    <div className="flex items-center gap-1 text-sm text-gray-500">
                                        <MapPin className="w-3 h-3" />
                                        {story.farmer.location}
                                    </div>
                                </div>
                            </div>

                            {/* Duration Badge */}
                            <div className="flex items-center gap-2 mb-4">
                                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                                    {isBM ? story.farmer.cropTypeBM : story.farmer.cropType}
                                </span>
                                <span className="text-xs text-gray-500">
                                    {t('stories.using')} {isBM ? story.durationBM : story.duration}
                                </span>
                            </div>

                            {/* Results Summary */}
                            <div className="grid grid-cols-3 gap-2 mb-4">
                                <div className="text-center p-2 bg-gray-50 rounded-lg">
                                    <TrendingDown className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                                    <div className="text-sm font-bold text-gray-800">-{story.results.costReduction.percentage}%</div>
                                    <div className="text-[10px] text-gray-500">Cost</div>
                                </div>
                                <div className="text-center p-2 bg-gray-50 rounded-lg">
                                    <Leaf className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                                    <div className="text-sm font-bold text-gray-800">-{story.results.emissionsReduction.tonnes}t</div>
                                    <div className="text-[10px] text-gray-500">CO₂</div>
                                </div>
                                <div className="text-center p-2 bg-gray-50 rounded-lg">
                                    <Award className="w-4 h-4 text-emerald-600 mx-auto mb-1" />
                                    <div className="text-sm font-bold text-gray-800">{story.results.creditsEarned.count}</div>
                                    <div className="text-[10px] text-gray-500">Credits</div>
                                </div>
                            </div>

                            {/* Quote Preview */}
                            <p className="text-sm text-gray-600 italic line-clamp-2 mb-4">
                                "{isBM ? story.testimonial.quoteBM : story.testimonial.quoteEN}"
                            </p>

                            {/* Read More */}
                            <div className="flex items-center text-emerald-600 text-sm font-medium group-hover:gap-2 transition-all">
                                {t('stories.readMore')}
                                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Stars decoration */}
                <div className="flex justify-center mt-8 gap-1">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                    <span className="ml-2 text-sm text-gray-600">Trusted by farmers across Malaysia</span>
                </div>
            </div>

            {/* Modal */}
            {selectedStory && (
                <StoryModal story={selectedStory} onClose={() => setSelectedStory(null)} />
            )}
        </section>
    );
}
